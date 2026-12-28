import {describe, test} from 'node:test';
import assert from 'node:assert/strict';
import makeToolboxXML from '../src/lib/make-toolbox-xml.js';
import {writeLegacyToolboxSetting} from '../src/lib/tw-ui-preferences.js';
import {moveCategory} from '../src/lib/toolbox-category-order.js';

test('moving an extension between built-ins retains missing categories for later projects', () => {
    const saved = ['motion', 'music', 'looks', 'pen'];
    const visible = ['motion', 'looks', 'pen', 'videoSensing'];
    assert.deepEqual(moveCategory(saved, visible, 'pen', 'looks'),
        ['motion', 'music', 'pen', 'looks', 'videoSensing']);
    assert.deepEqual(moveCategory(saved, visible, 'motion', null),
        ['music', 'looks', 'pen', 'videoSensing', 'motion']);
});

const getCategoryXML = (toolboxXML, categoryId) => {
    const pattern = new RegExp(`<category[^>]*id="${categoryId}"[^>]*>[\\s\\S]*?<\\/category>`);
    const match = toolboxXML.match(pattern);
    return match ? match[0] : null;
};

test('legacy toolbox switches palettes without dropping extensions', t => {
    const values = new Map();
    globalThis.window = {localStorage: {
        getItem: key => values.get(key) ?? null,
        setItem: (key, value) => values.set(key, value)
    }};
    t.after(() => { delete globalThis.window; });
    const categories = [{id: 'extra', xml: '<category id="extra"></category>'}];
    const render = () => makeToolboxXML(null, false, false, 'sprite', categories);
    assert.ok(getCategoryXML(render(), 'camera'));
    writeLegacyToolboxSetting(true);
    const legacy = render();
    assert.equal(getCategoryXML(legacy, 'camera'), null);
    assert.ok(getCategoryXML(legacy, 'motion'));
    assert.ok(getCategoryXML(legacy, 'extra'));
    writeLegacyToolboxSetting(false);
    assert.ok(getCategoryXML(render(), 'camera'));
});

describe('makeToolboxXML appendTo support', () => {
    test('appends extension blocks to an existing core category', () => {
        const toolboxXML = makeToolboxXML(null, false, false, 'target-id', [
            {
                id: 'myExtension',
                appendTo: 'control',
                xml: '<category name="My Extension" id="myExtension"><block type="myExtension_block"></block></category>'
            }
        ]);

        const controlCategoryXML = getCategoryXML(toolboxXML, 'control');
        assert.ok(controlCategoryXML.includes('<block type="myExtension_block"></block>'));
        assert.ok(!toolboxXML.includes('id="myExtension"'));
    });

    test('keeps extension category when appendTo target is unknown', () => {
        const toolboxXML = makeToolboxXML(null, false, false, 'target-id', [
            {
                id: 'myExtension',
                appendTo: 'not-a-category',
                xml: '<category name="My Extension" id="myExtension"><block type="myExtension_block"></block></category>'
            }
        ]);

        const extensionCategoryXML = getCategoryXML(toolboxXML, 'myExtension');
        assert.ok(extensionCategoryXML.includes('<block type="myExtension_block"></block>'));
    });
});
