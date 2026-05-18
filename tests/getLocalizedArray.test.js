const fs = require('fs');
const path = require('path');
const jsdom = require('jsdom');
const { JSDOM } = jsdom;

// Read the index.html file
const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');

describe('getLocalizedArray', () => {
    let dom;
    let window;

    beforeEach(() => {
        // Prevent console errors from loading fetch
        const virtualConsole = new jsdom.VirtualConsole();

        dom = new JSDOM(html, {
            runScripts: "dangerously",
            virtualConsole: virtualConsole // Mute console errors
        });
        window = dom.window;

        // Define a mock fetch to avoid errors in index.html
        window.fetch = jest.fn().mockImplementation(() => Promise.resolve({
            ok: true,
            json: () => Promise.resolve({ services: [] })
        }));
    });

    test('should return the original array if input is an array', () => {
        const input = ['doc1', 'doc2'];
        expect(window.getLocalizedArray(input)).toBe(input);
    });

    test('should return the array for the current language if input is an object', () => {
        // Mock currentLanguage in global scope (since getLocalizedArray uses global currentLanguage)
        window.currentLanguage = 'km';
        const input = { km: ['km_doc1'], en: ['en_doc1'] };
        // In JSDOM with dangerously run scripts, the function accesses the window.currentLanguage.
        // Wait, if it accesses `currentLanguage` and we set `window.currentLanguage`, does it update the global variable?
        // In JS inside JSDOM, `let currentLanguage = 'km';` is declared at the top level of the script.
        // It's not a property of `window` if it's declared with `let`!
        // To change it, we need to call `window.switchLanguage('en')`!

        expect(window.getLocalizedArray(input)).toEqual(['km_doc1']);

        window.switchLanguage('en');
        expect(window.getLocalizedArray(input)).toEqual(['en_doc1']);
    });

    test('should fallback to en if currentLanguage is not found in object', () => {
        window.switchLanguage('fr'); // fr is not in the object
        const input = { en: ['en_doc1'], km: ['km_doc1'] };
        expect(window.getLocalizedArray(input)).toEqual(['en_doc1']);
    });

    test('should fallback to km if currentLanguage and en are not found', () => {
        window.switchLanguage('fr');
        const input = { km: ['km_doc1'] };
        expect(window.getLocalizedArray(input)).toEqual(['km_doc1']);
    });

    test('should return an empty array if input is an object and no fallbacks match', () => {
        window.switchLanguage('fr');
        const input = { jp: ['jp_doc1'] };
        expect(window.getLocalizedArray(input)).toEqual([]);
    });

    test('should handle falsy or invalid input robustly', () => {
        expect(window.getLocalizedArray(undefined)).toEqual([]);
        expect(window.getLocalizedArray(null)).toEqual([]);
        expect(window.getLocalizedArray('')).toEqual([]);
        expect(window.getLocalizedArray(123)).toEqual([]);
    });
});
