const fs = require('fs');
const path = require('path');

describe('getLocalizedArray', () => {
  let currentLanguage;
  let getLocalizedArray;

  beforeAll(() => {
    // Extract the function from index.html
    const html = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf8');

    // Better way to extract function - find the definition and matching closing brace
    const startIdx = html.indexOf('function getLocalizedArray');
    if (startIdx !== -1) {
      let endIdx = -1;
      let braceCount = 0;
      let started = false;

      for (let i = startIdx; i < html.length; i++) {
        if (html[i] === '{') {
          braceCount++;
          started = true;
        } else if (html[i] === '}') {
          braceCount--;
        }

        if (started && braceCount === 0) {
          endIdx = i + 1;
          break;
        }
      }

      if (endIdx !== -1) {
        const funcBody = html.substring(startIdx, endIdx);

        // Create a closure to hold currentLanguage
        getLocalizedArray = function(arrayObj) {
          // We evaluate a function that takes currentLanguage and returns the result of getLocalizedArray
          return new Function('currentLanguage', 'arrayObj',
            `
            ${funcBody}
            return getLocalizedArray(arrayObj);
            `
          )(currentLanguage, arrayObj);
        };
      } else {
        throw new Error('Could not find end of getLocalizedArray function');
      }
    } else {
      throw new Error('Could not find getLocalizedArray function in index.html');
    }
  });

  beforeEach(() => {
    currentLanguage = 'km';
  });

  test('returns the same array if passed an array', () => {
    const input = ['item1', 'item2'];
    expect(getLocalizedArray(input)).toBe(input);
  });

  test('returns currentLanguage array if available', () => {
    currentLanguage = 'en';
    const input = {
      en: ['en1', 'en2'],
      km: ['km1', 'km2']
    };
    expect(getLocalizedArray(input)).toBe(input.en);
  });

  test('falls back to English if currentLanguage is not available', () => {
    currentLanguage = 'fr'; // Unsupported language
    const input = {
      en: ['en1', 'en2'],
      km: ['km1', 'km2']
    };
    expect(getLocalizedArray(input)).toBe(input.en);
  });

  test('falls back to Khmer if English is not available', () => {
    currentLanguage = 'fr';
    const input = {
      km: ['km1', 'km2']
    };
    expect(getLocalizedArray(input)).toBe(input.km);
  });

  test('returns an empty array if no language keys are found', () => {
    const input = {
      fr: ['fr1', 'fr2']
    };
    expect(getLocalizedArray(input)).toEqual([]);
  });

  test('handles falsy input by returning empty array', () => {
    expect(getLocalizedArray(null)).toEqual([]);
    expect(getLocalizedArray(undefined)).toEqual([]);
  });
});
