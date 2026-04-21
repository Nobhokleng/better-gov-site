const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

describe('loadServices error handling', () => {
  let dom;
  let window;
  let document;

  beforeEach(() => {
    const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');

    // Create DOM and control when scripts execute
    dom = new JSDOM(html, {
      runScripts: "outside-only" // Don't run scripts automatically
    });

    window = dom.window;
    document = window.document;

    // Mock APIs before running any scripts
    window.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ services: [] })
    });
    window.console.error = jest.fn();

    // Extract scripts and execute them manually
    const scriptTags = document.querySelectorAll('script');
    scriptTags.forEach(script => {
      if (script.textContent) {
        dom.window.eval(script.textContent);
      }
    });

    // Manually initialize the cache to prevent TypeError: Cannot read properties of undefined
    window.initializeDOMCache();

    // Clear the initial automatic call to loadServices triggered by DOMContentLoaded
    window.console.error.mockClear();
    window.fetch.mockClear();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should handle non-ok fetch response', async () => {
    // Setup fetch mock to return non-ok
    window.fetch.mockResolvedValueOnce({
      ok: false,
      status: 404
    });

    // We can call the loadServices function directly now since it's global
    await window.loadServices();

    // Find the error with HTTP error
    const httpErrorCall = window.console.error.mock.calls.find(call =>
      call[1] && call[1].message && call[1].message.includes('HTTP error')
    );
    expect(httpErrorCall).toBeDefined();
    expect(httpErrorCall[1].message).toBe('HTTP error! status: 404');

    // Check if UI gets updated properly (it might use Khmer text based on currentLanguage)
    const servicesContainer = document.getElementById('servicesContainer');
    const containerHtml = servicesContainer.innerHTML;

    // It should have error message content
    expect(containerHtml).toContain('Error: HTTP error! status: 404');

    // Should have error icon
    expect(containerHtml).toContain('fa-exclamation-triangle');
  });

  it('should handle fetch network error', async () => {
    // Setup fetch mock to reject (network error)
    const error = new Error('Network connection failed');
    window.fetch.mockRejectedValueOnce(error);

    // Call loadServices directly
    await window.loadServices();

    // Check if UI gets updated properly
    const servicesContainer = document.getElementById('servicesContainer');
    const containerHtml = servicesContainer.innerHTML;

    expect(containerHtml).toContain('Error: Network connection failed');
    expect(containerHtml).toContain('fa-exclamation-triangle');
  });
});
