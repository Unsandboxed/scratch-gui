import assert from 'node:assert/strict';
import test from 'node:test';
import {readUiScaleSetting, writeUiScaleSetting} from '../src/lib/tw-ui-preferences.js';

test('UI scale starts at 100% and respects an explicitly saved scale', t => {
    const values = new Map();
    globalThis.window = {
        localStorage: {
            getItem: key => values.get(key) ?? null,
            setItem: (key, value) => values.set(key, value)
        }
    };
    t.after(() => { delete globalThis.window; });
    assert.equal(readUiScaleSetting(), 1);
    writeUiScaleSetting(0.85);
    assert.equal(readUiScaleSetting(), 0.85);
});
