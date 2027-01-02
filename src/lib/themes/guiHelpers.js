import {ACCENT_CUSTOM, GUI_DARK, GUI_LIGHT, Theme} from '.';
import AddonHooks from '../../addons/hooks';
import {readForceAccentInDarkModeSetting} from '../tw-ui-preferences';
import './global-styles.css';

let categoryTextPatchInstalled = false;
let blocklyTextRetryTimer = null;
let blocklyTextRetryAttempts = 0;
let pendingUseCategoryTextColor = false;
const MAX_BLOCKLY_TEXT_RETRY_ATTEMPTS = 80;

const patchBlocklyCategoryTextUpdates = () => {
    if (categoryTextPatchInstalled) return;
    if (typeof window === 'undefined' || !window.ScratchBlocks) return;

    const Blockly = window.ScratchBlocks;
    if (!Blockly.BlockSvg || !Blockly.BlockSvg.prototype || !Blockly.BlockSvg.prototype.updateColour) return;

    const originalUpdateColour = Blockly.BlockSvg.prototype.updateColour;
    Blockly.BlockSvg.prototype.updateColour = function (...args) {
        const result = originalUpdateColour.call(this, ...args);

        const useCategoryTextColor = Boolean(Blockly.__twUseCategoryTextColor);
        const tertiary = this && typeof this.getColourTertiary === 'function' ? this.getColourTertiary() : null;
        const fields = [];

        if (this && Array.isArray(this.inputList)) {
            for (const input of this.inputList) {
                if (input && Array.isArray(input.fieldRow)) {
                    fields.push(...input.fieldRow);
                }
            }
        }

        for (const field of fields) {
            if (!field || !field.textElement_) continue;

            const className = String(field.className_ || '');
            const isEditableLabel = className.includes('blocklyEditableLabel');
            const supportsCategoryColor = className.includes('blocklyText') || className.includes('blocklyDropdownText');

            if (!supportsCategoryColor || isEditableLabel) continue;

            if (useCategoryTextColor && tertiary) {
                field.textElement_.style.setProperty('fill', tertiary, 'important');
                if (field.arrow_) {
                    const arrowParts = field.arrow_.querySelectorAll('path');
                    for (const part of arrowParts) {
                        part.setAttribute('fill', tertiary);
                    }
                }
            } else {
                field.textElement_.style.removeProperty('fill');
            }
        }

        return result;
    };

    categoryTextPatchInstalled = true;
};

const refreshBlocklyTextColors = () => {
    if (typeof window === 'undefined' || !window.ScratchBlocks) return;

    const scratchBlocks = window.ScratchBlocks;
    const allBlocks = [];
    const mainWorkspace = scratchBlocks.mainWorkspace;

    if (mainWorkspace && typeof mainWorkspace.getAllBlocks === 'function') {
        allBlocks.push(...mainWorkspace.getAllBlocks(false));
    }

    const toolbox = mainWorkspace && mainWorkspace.getToolbox ? mainWorkspace.getToolbox() : null;
    const flyoutWorkspace = toolbox && toolbox.flyout_ && toolbox.flyout_.workspace_;
    if (flyoutWorkspace && typeof flyoutWorkspace.getAllBlocks === 'function') {
        allBlocks.push(...flyoutWorkspace.getAllBlocks(false));
    }

    for (const block of allBlocks) {
        if (block && block.rendered && typeof block.updateColour === 'function') {
            block.updateColour();
        }
    }
};

const applyBlocklyCategoryTextMode = useCategoryTextColor => {
    if (typeof window === 'undefined') return;

    pendingUseCategoryTextColor = Boolean(useCategoryTextColor);

    if (window.ScratchBlocks) {
        patchBlocklyCategoryTextUpdates();
        window.ScratchBlocks.__twUseCategoryTextColor = pendingUseCategoryTextColor;
        refreshBlocklyTextColors();

        if (blocklyTextRetryTimer) {
            window.clearTimeout(blocklyTextRetryTimer);
            blocklyTextRetryTimer = null;
        }
        blocklyTextRetryAttempts = 0;
        return;
    }

    if (blocklyTextRetryTimer || blocklyTextRetryAttempts >= MAX_BLOCKLY_TEXT_RETRY_ATTEMPTS) {
        return;
    }

    blocklyTextRetryTimer = window.setTimeout(() => {
        blocklyTextRetryTimer = null;
        blocklyTextRetryAttempts += 1;
        applyBlocklyCategoryTextMode(pendingUseCategoryTextColor);
    }, 50);
};

const BLOCK_COLOR_NAMES = [
    // Corresponds to the name of the object in blockColors
    'motion',
    'looks',
    'sounds',
    'control',
    'event',
    'sensing',
    'pen',
    'operators',
    'data',
    'data_lists',
    'more',
    'addons'
];

const STYLE_EFFECT_KEYS = [
    'font-family',
    'display-font-family',
    'ui-motion-duration',
    'ui-motion-ease',
    'ui-hover-translate-y',
    'ui-hover-scale',
    'ui-tab-radius',
    'ui-panel-radius',
    'ui-stage-radius',
    'ui-control-radius',
    'body-background-image',
    'body-blend-mode',
    'tab-background-image',
    'tab-shadow',
    'tab-text-shadow',
    'tab-align',
    'tab-gap',
    'tab-list-inset',
    'tab-overlap',
    'control-idle-background',
    'control-idle-border',
    'control-hover-background',
    'control-active-background',
    'tab-height',
    'tab-selected-height',
    'tab-padding',
    'tab-background-color',
    'tab-hover-background-color',
    'tab-selected-background-color',
    'tab-active-background-color',
    'tab-active-background-image',
    'tab-active-shadow',
    'tab-active-translate-y',
    'tab-unselected-foreground',
    'tab-selected-foreground',
    'tab-hover-background-image',
    'tab-selected-background-image',
    'tab-selected-shadow',
    'menu-bar-foreground',
    'menu-icon-filter',
    'menu-popup-border',
    'menu-popup-background',
    'menu-popup-shadow',
    'menu-radius',
    'submenu-radius',
    'menu-padding',
    'menu-item-margin',
    'menu-item-radius',
    'menu-backdrop-filter',
    'menu-shadow',
    'menu-border',
    'menu-item-hover-background',
    'menu-section-border',
    'menu-scrollbar-thumb',
    'menu-item-text-shadow',
    'menu-surface-image',
    'panel-background-image',
    'panel-backdrop-filter',
    'panel-shadow',
    'panel-border',
    'panel-highlight',
    'stage-background-image',
    'stage-shadow',
    'stage-header-background',
    'stage-header-border',
    'stage-button-background-image',
    'stage-button-border',
    'stage-button-backdrop-filter',
    'stage-control-group-border',
    'stage-control-group-backdrop-filter',
    'stage-button-shadow',
    'stage-size-icon-filter',
    'stage-size-selected-icon-filter',
    'workspace-background-image',
    'workspace-background-size',
    'workspace-inset-shadow',
    'workspace-dot-opacity',
    'sprite-card-hover-background',
    'sprite-card-selected-background',
    'sprite-card-highlight',
    'sprite-card-glow',
    'popover-background-image',
    'popover-backdrop-filter'
];

const FORCED_LIGHT_ACCENT_GUI_KEYS = [
    'menu-bar-background',
    'menu-bar-background-image',
    'ui-modal-header-background',
    'ui-modal-header-foreground',
    'fullscreen-accent'
];

/**
 * @param {string} css CSS color or var(--...)
 * @returns {string} evaluated CSS
 */
const evaluateCSS = css => {
    const variableMatch = css.match(/^var\(([\w-]+)\)$/);
    if (variableMatch) {
        return document.documentElement.style.getPropertyValue(variableMatch[1]);
    }
    return css;
};

/**
 * @param {Theme} theme the theme
 * @param {Theme} [previousTheme] previously applied theme
 */
const applyGuiColors = (theme, previousTheme) => {
    const doc = document.documentElement;
    doc.dataset.themeStyle = theme.style;

    const defaultGuiColors = Theme.light.getGuiColors();
    for (const [name, value] of Object.entries(defaultGuiColors)) {
        doc.style.setProperty(`--${name}-default`, value);
    }

    const guiColors = theme.getGuiColors();
    const effectiveGuiColors = {...guiColors};

    if (theme.gui === GUI_DARK && readForceAccentInDarkModeSetting()) {
        const lightModeGuiColors = theme.set('gui', GUI_LIGHT).getGuiColors();
        if (theme.accent === ACCENT_CUSTOM) {
            effectiveGuiColors['menu-bar-foreground'] = lightModeGuiColors['menu-bar-foreground'];
            effectiveGuiColors['menu-icon-filter'] = lightModeGuiColors['menu-icon-filter'];
        }
        for (const key of FORCED_LIGHT_ACCENT_GUI_KEYS) {
            if (Object.prototype.hasOwnProperty.call(lightModeGuiColors, key)) {
                effectiveGuiColors[key] = lightModeGuiColors[key];
            }
        }
    }

    for (const [name, value] of Object.entries(effectiveGuiColors)) {
        doc.style.setProperty(`--${name}`, value);
    }

    const defaultStyleEffects = Theme.light.getStyleEffects();
    for (const name of STYLE_EFFECT_KEYS) {
        const defaultValue = defaultStyleEffects[name];
        if (defaultValue !== undefined && defaultValue !== null) {
            doc.style.setProperty(`--theme-${name}`, defaultValue);
        } else {
            // Keep the CSS fallback from global-styles.css when a style does not define this key.
            doc.style.removeProperty(`--theme-${name}`);
        }
    }

    const styleEffects = theme.getStyleEffects();
    for (const [name, value] of Object.entries(styleEffects)) {
        if (value !== undefined && value !== null) {
            doc.style.setProperty(`--theme-${name}`, value);
        }
    }

    const blockColors = theme.getBlockColors();

    doc.style.setProperty('--theme-workspace-surface-color', blockColors.workspace);
    doc.style.setProperty('--editorTheme3-blockText', blockColors.text);
    doc.style.setProperty('--editorTheme3-inputColor', blockColors.textField);
    doc.style.setProperty('--editorTheme3-inputColor-text', blockColors.textFieldText);
    for (const color of BLOCK_COLOR_NAMES) {
        doc.style.setProperty(`--editorTheme3-${color}-primary`, blockColors[color].primary);
        doc.style.setProperty(`--editorTheme3-${color}-secondary`, blockColors[color].secondary);
        doc.style.setProperty(`--editorTheme3-${color}-tertiary`, blockColors[color].tertiary);
        doc.style.setProperty(`--editorTheme3-${color}-field-background`, blockColors[color].quaternary);
    }

    const accentOnly = previousTheme && previousTheme.blocks === theme.blocks &&
        previousTheme.gui === theme.gui && previousTheme.style === theme.style &&
        (previousTheme.accent !== theme.accent || previousTheme.customAccent !== theme.customAccent);
    if (!accentOnly || JSON.stringify(previousTheme.getBlockColors()) !== JSON.stringify(blockColors)) {
        applyBlocklyCategoryTextMode(false);
    }

    // Some browsers will color their interfaces to match theme-color, so if we make it the same color as our
    // menu bar, it'll look pretty cool.
    let metaThemeColor = document.head.querySelector('meta[name=theme-color]');
    if (!metaThemeColor) {
        metaThemeColor = document.createElement('meta');
        metaThemeColor.setAttribute('name', 'theme-color');
        document.head.appendChild(metaThemeColor);
    }
    metaThemeColor.setAttribute('content', evaluateCSS(effectiveGuiColors['menu-bar-background']));

    // a horrible hack for icons...
    window.Recolor = {
        primary: effectiveGuiColors['looks-secondary']
    };
    AddonHooks.recolorCallbacks.forEach(i => i());
};

export {
    applyGuiColors
};
