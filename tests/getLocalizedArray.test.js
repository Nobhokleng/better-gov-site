const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');

const scriptContentMatch = html.match(/<script>([\s\S]*?)<\/script>/);
const scriptContent = scriptContentMatch ? scriptContentMatch[1] : '';

const functionMatch = scriptContent.match(/function getLocalizedArray\([^\)]*\)\s*{[\s\S]*?}/);

if (!functionMatch) {
    throw new Error('getLocalizedArray function not found in index.html');
}

// We wrap it so that currentLanguage can be injected
const getLocalizedArrayFactory = new Function('currentLanguage', `
    ${functionMatch[0]}
    return getLocalizedArray;
`);

describe('getLocalizedArray', () => {
    test('returns the array itself if the input is an array', () => {
        const getLocalizedArray = getLocalizedArrayFactory('km');
        const input = ['Item 1', 'Item 2'];
        expect(getLocalizedArray(input)).toBe(input);
    });

    test('returns the array for the current language', () => {
        let getLocalizedArray = getLocalizedArrayFactory('km');
        const input = {
            km: ['សកម្មភាព ១', 'សកម្មភាព ២'],
            en: ['Item 1', 'Item 2']
        };
        expect(getLocalizedArray(input)).toEqual(['សកម្មភាព ១', 'សកម្មភាព ២']);

        getLocalizedArray = getLocalizedArrayFactory('en');
        expect(getLocalizedArray(input)).toEqual(['Item 1', 'Item 2']);
    });

    test('falls back to English if current language is missing', () => {
        const getLocalizedArray = getLocalizedArrayFactory('km');
        const input = {
            en: ['Item 1', 'Item 2']
        };
        expect(getLocalizedArray(input)).toEqual(['Item 1', 'Item 2']);
    });

    test('falls back to Khmer if English is missing and current language is missing', () => {
        const getLocalizedArray = getLocalizedArrayFactory('fr');
        const input = {
            km: ['សកម្មភាព ១', 'សកម្មភាព ២']
        };
        expect(getLocalizedArray(input)).toEqual(['សកម្មភាព ១', 'សកម្មភាព ២']);
    });

    test('returns empty array if input has no valid language keys and is not an array', () => {
        const getLocalizedArray = getLocalizedArrayFactory('km');
        const input = {
            fr: ['Item 1', 'Item 2']
        };
        expect(getLocalizedArray(input)).toEqual([]);
    });

    test('handles undefined/null input gracefully', () => {
        const getLocalizedArray = getLocalizedArrayFactory('km');
        expect(getLocalizedArray(undefined)).toEqual([]);
        expect(getLocalizedArray(null)).toEqual([]);
    });
});
