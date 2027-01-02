import defaultsDeep from 'lodash.defaultsdeep';

import * as accentPurple from './accent/purple';
import * as accentBlue from './accent/blue';
import * as accentRed from './accent/red';
import * as accentGray from './accent/gray';
import * as accentGreen from './accent/green';
import * as accentRainbow from './accent/rainbow';
import * as accentTrans from './accent/trans';
import * as accentCustom from './accent/custom';

import * as guiLight from './gui/light';
import * as guiDark from './gui/dark';

import * as styleClassic from './style/classic';
import * as styleModern from './style/modern';

import * as blocksThree from './blocks/three';
import * as blocksHighContrast from './blocks/high-contrast';
import * as blocksDark from './blocks/dark';
import * as blocksFlash from './blocks/flash';

const ACCENT_PURPLE = 'purple';
const ACCENT_BLUE = 'blue';
const ACCENT_RED = 'red';
const ACCENT_GRAY = 'gray';
const ACCENT_GREEN = 'green';
const ACCENT_RAINBOW = 'rainbow';
const ACCENT_TRANS = 'trans';
const ACCENT_CUSTOM = 'custom';
const ACCENT_MAP = {
    [ACCENT_PURPLE]: accentPurple,
    [ACCENT_BLUE]: accentBlue,
    [ACCENT_RED]: accentRed,
    [ACCENT_GRAY]: accentGray,
    [ACCENT_GREEN]: accentGreen,
    [ACCENT_RAINBOW]: accentRainbow,
    [ACCENT_TRANS]: accentTrans,
    [ACCENT_CUSTOM]: {guiColors: accentCustom.getGuiColors(accentCustom.defaultColor), blockColors: {}, effects: accentCustom.effects}
};

const ACCENT_DEFAULT = ACCENT_GRAY;

const GUI_LIGHT = 'light';
const GUI_DARK = 'dark';
const GUI_MAP = {
    [GUI_LIGHT]: guiLight,
    [GUI_DARK]: guiDark
};
const GUI_DEFAULT = GUI_LIGHT;

const STYLE_CLASSIC = 'classic';
const STYLE_MODERN = 'modern';
const STYLE_DEFAULT = STYLE_CLASSIC;
const STYLE_MAP = {
    [STYLE_CLASSIC]: styleClassic,
    [STYLE_MODERN]: styleModern
};

const resolveStyleVariant = (style, key, gui) => {
    const styleDef = STYLE_MAP[style];
    const legacyGetter = key === 'guiColors' ? 'getGuiColors' : 'getEffects';

    if (styleDef && typeof styleDef[legacyGetter] === 'function') {
        return styleDef[legacyGetter](gui);
    }

    const byMode = styleDef ? styleDef[key] : null;
    if (!byMode || typeof byMode !== 'object') {
        return {};
    }

    return byMode[gui] || byMode[GUI_LIGHT] || {};
};

const getStyleGuiColors = (style, gui) => resolveStyleVariant(style, 'guiColors', gui);
const getStyleEffects = (style, gui) => resolveStyleVariant(style, 'effects', gui);
const getAccentEffects = (accent, gui) => {
    const accentDef = ACCENT_MAP[accent];
    if (!accentDef) {
        return {};
    }

    if (typeof accentDef.getEffects === 'function') {
        return accentDef.getEffects(gui);
    }

    const effects = accentDef.effects;
    if (!effects || typeof effects !== 'object') {
        return {};
    }

    const byGui = effects[gui];
    if (byGui && typeof byGui === 'object') {
        return byGui;
    }

    return effects;
};
const MODERN_BLOCK_SURFACE_KEYS = [
    'workspace',
    'flyout',
    'toolbox',
    'toolboxSelected',
    'toolboxHover',
    'toolboxText',
    'blackText',
    'flyoutLabelColor',
    'gridColor',
    'scrollbar',
    'scrollbarHover',
    'contextMenuBackground',
    'contextMenuBorder',
    'contextMenuForeground',
    'contextMenuActiveBackground',
    'valueReportBackground',
    'valueReportBorder',
    'valueReportForeground',
    'textField',
    'textFieldText',
    'menuHover'
];

const getStyleBlockColors = (style, gui) => {
    if (style !== STYLE_MODERN) {
        return {};
    }

    const styleColors = resolveStyleVariant(style, 'blockColors', gui);
    const picked = {};
    for (const key of MODERN_BLOCK_SURFACE_KEYS) {
        if (Object.prototype.hasOwnProperty.call(styleColors, key)) {
            picked[key] = styleColors[key];
        }
    }
    return picked;
};

const BLOCKS_THREE = 'three';
const BLOCKS_DARK = 'dark';
const BLOCKS_HIGH_CONTRAST = 'high-contrast';
const BLOCKS_FLASH = 'flash';
const BLOCKS_CUSTOM = 'custom';
const BLOCKS_DEFAULT = BLOCKS_THREE;
const defaultBlockColors = blocksThree.blockColors;
const BLOCKS_MAP = {
    [BLOCKS_THREE]: {
        blocksMediaFolder: 'blocks-media/default',
        colors: blocksThree.blockColors,
        extensions: blocksThree.extensions,
        customExtensionColors: {},
        useForStage: true
    },
    [BLOCKS_HIGH_CONTRAST]: {
        blocksMediaFolder: 'blocks-media/high-contrast',
        colors: defaultsDeep({}, blocksHighContrast.blockColors, defaultBlockColors),
        extensions: blocksHighContrast.extensions,
        customExtensionColors: blocksHighContrast.customExtensionColors,
        useForStage: true
    },
    [BLOCKS_DARK]: {
        blocksMediaFolder: 'blocks-media/default',
        colors: defaultsDeep({}, blocksDark.blockColors, defaultBlockColors),
        extensions: blocksDark.extensions,
        customExtensionColors: blocksDark.customExtensionColors,
        useForStage: false
    },
    [BLOCKS_FLASH]: {
        blocksMediaFolder: 'blocks-media/flash',
        colors: defaultsDeep({}, blocksFlash.blockColors, defaultBlockColors),
        extensions: {},
        customExtensionColors: {},
        useForStage: false
    },
    [BLOCKS_CUSTOM]: {
        // to be filled by editor-theme3 addon
        blocksMediaFolder: 'blocks-media/default',
        colors: blocksThree.blockColors,
        extensions: {},
        customExtensionColors: {},
        useForStage: false
    }
};

const STYLE_DEFAULT_GUI_COLORS = accentGray.STYLE_GUI_COLORS;

let themeObjectsCreated = 0;

class Theme {
    constructor (accent, gui, blocks, style, customAccent) {
        // do not modify these directly
        /** @readonly */
        this.id = ++themeObjectsCreated;
        /** @readonly */
        this.accent = Object.prototype.hasOwnProperty.call(ACCENT_MAP, accent) ? accent : ACCENT_DEFAULT;
        this.customAccent = accentCustom.isHexColor(customAccent) ? customAccent.toLowerCase() : accentCustom.defaultColor;
        /** @readonly */
        this.gui = Object.prototype.hasOwnProperty.call(GUI_MAP, gui) ? gui : GUI_DEFAULT;
        /** @readonly */
        this.blocks = Object.prototype.hasOwnProperty.call(BLOCKS_MAP, blocks) ? blocks : BLOCKS_DEFAULT;
        /** @readonly */
        this.style = Object.prototype.hasOwnProperty.call(STYLE_MAP, style) ? style : STYLE_DEFAULT;

        this._guiColors = null;
        this._blockColors = null;
        this._blockColorsSource = null;
    }

    static light = new Theme(ACCENT_DEFAULT, GUI_LIGHT, BLOCKS_DEFAULT, STYLE_DEFAULT);
    static dark = new Theme(ACCENT_DEFAULT, GUI_DARK, BLOCKS_DEFAULT, STYLE_DEFAULT);
    static highContrast = new Theme(ACCENT_DEFAULT, GUI_DEFAULT, BLOCKS_HIGH_CONTRAST, STYLE_DEFAULT);

    set (what, to) {
        if (what === 'accent') {
            return new Theme(to, this.gui, this.blocks, this.style, this.customAccent);
        } else if (what === 'customAccent') {
            return new Theme(ACCENT_CUSTOM, this.gui, this.blocks, this.style, to);
        } else if (what === 'gui') {
            return new Theme(this.accent, to, this.blocks, this.style, this.customAccent);
        } else if (what === 'blocks') {
            return new Theme(this.accent, this.gui, to, this.style, this.customAccent);
        } else if (what === 'style') {
            return new Theme(this.accent, this.gui, this.blocks, to, this.customAccent);
        }
        throw new Error(`Unknown theme property: ${what}`);
    }

    getBlocksMediaFolder () {
        return BLOCKS_MAP[this.blocks].blocksMediaFolder;
    }

    getGuiColors () {
        if (!this._guiColors) {
            const accentGuiColors = (this.accent === ACCENT_GRAY && this.style !== STYLE_CLASSIC)
                ? (accentGray.STYLE_GUI_COLORS[this.style] || accentGray.guiColors)
                : ACCENT_MAP[this.accent].guiColors;
            this._guiColors = defaultsDeep(
                {},
                this.accent === ACCENT_CUSTOM ? accentCustom.getGuiColors(this.customAccent, this.gui) : accentGuiColors,
                getStyleGuiColors(this.style, this.gui),
                GUI_MAP[this.gui].guiColors,
                guiLight.guiColors
            );
        }
        return this._guiColors;
    }

    getStyleEffects () {
        return defaultsDeep(
            {},
            getAccentEffects(this.accent, this.gui),
            getStyleEffects(this.style, this.gui)
        );
    }

    getBlockColors () {
        const blockColors = BLOCKS_MAP[this.blocks].colors;
        if (!this._blockColors || this._blockColorsSource !== blockColors) {
            this._blockColorsSource = blockColors;
            this._blockColors = defaultsDeep(
                {},
                ACCENT_MAP[this.accent].blockColors,
                getStyleBlockColors(this.style, this.gui),
                GUI_MAP[this.gui].blockColors,
                blockColors
            );
        }
        return this._blockColors;
    }

    getExtensions () {
        return BLOCKS_MAP[this.blocks].extensions;
    }

    isDark () {
        return this.getGuiColors()['color-scheme'] === 'dark';
    }

    getStageBlockColors () {
        if (BLOCKS_MAP[this.blocks].useForStage) {
            return this.getBlockColors();
        }
        return Theme.light.getBlockColors();
    }

    getCustomExtensionColors () {
        return BLOCKS_MAP[this.blocks].customExtensionColors;
    }
}

export {
    Theme,
    defaultBlockColors,

    ACCENT_GRAY,
    ACCENT_RED,
    ACCENT_PURPLE,
    ACCENT_BLUE,
    ACCENT_GREEN,
    ACCENT_RAINBOW,
    ACCENT_TRANS,
    ACCENT_CUSTOM,
    ACCENT_MAP,

    GUI_LIGHT,
    GUI_DARK,
    GUI_MAP,

    STYLE_CLASSIC,
    STYLE_MODERN,
    STYLE_MAP,

    BLOCKS_THREE,
    BLOCKS_DARK,
    BLOCKS_HIGH_CONTRAST,
    BLOCKS_FLASH,
    BLOCKS_CUSTOM,
    BLOCKS_MAP,
    STYLE_DEFAULT_GUI_COLORS
};
