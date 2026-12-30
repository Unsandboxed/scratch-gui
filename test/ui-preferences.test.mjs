import assert from 'node:assert/strict';
import test from 'node:test';
import {
    applyGlobalUiPreferences, readMotionEffect, readUiScaleSetting, writeMotionEffect, writeUiScaleSetting
} from '../src/lib/tw-ui-preferences.js';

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

test('motion effects ignore global preferences and apply independently', t => {
    const values = new Map([['tw:motionPreference', 'reduced']]);
    const attrs = new Map();
    const flags = {};
    globalThis.window = {
        localStorage: {
            getItem: key => values.get(key) ?? null,
            setItem: (key, value) => values.set(key, value),
            removeItem: key => values.delete(key)
        },
        matchMedia: () => ({matches: true}),
        ScratchBlocks: {FeatureFlags: flags}
    };
    globalThis.document = {documentElement: {
        style: {setProperty () {}},
        toggleAttribute: (key, value) => attrs.set(key, value)
    }};
    t.after(() => {
        delete globalThis.window;
        delete globalThis.document;
    });
    writeMotionEffect('wrap', false);
    applyGlobalUiPreferences();
    assert.equal(attrs.get('data-tw-no-wrap'), true);
    assert.equal(attrs.get('data-tw-no-slide'), false);
    assert.equal(flags.enableModernFlyoutVisibilityAnimation, true);
    writeMotionEffect('toolbox', false);
    writeMotionEffect('wrap', true);
    applyGlobalUiPreferences();
    assert.equal(flags.enableModernFlyoutVisibilityAnimation, false);
    assert.equal(attrs.get('data-tw-no-wrap'), false);
    assert.equal(readMotionEffect('hover'), true);
});
