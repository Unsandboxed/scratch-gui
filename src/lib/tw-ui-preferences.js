const UI_SCALE_STORAGE_KEY = 'tw:uiScale';
const MOTION_STORAGE_KEY = 'tw:motionPreference';
const MODAL_BLUR_STORAGE_KEY = 'tw:modalBlurEnabled';
const FORCE_ACCENT_IN_DARK_MODE_STORAGE_KEY = 'tw:forceAccentInDarkMode';
const SPRITE_SELECTOR_DENSITY_STORAGE_KEY = 'tw:spriteSelectorDensity';
const LEGACY_COMPACT_SELECTOR_STORAGE_KEY = 'tw:spriteSelectorCompact';
const REMEMBER_TOOLBOX_CATEGORY_STORAGE_KEY = 'tw:rememberToolboxCategory';
const LEGACY_TOOLBOX_STORAGE_KEY = 'tw:legacyToolbox';
const CATEGORY_ORDER_KEY = 'tw:toolboxCategoryOrder';
const CATEGORY_DRAG_KEY = 'tw:allowToolboxCategoryDrag';
const LAST_TOOLBOX_CATEGORY_STORAGE_KEY = 'tw:lastToolboxCategory';
const STAGE_ON_LEFT_STORAGE_KEY = 'tw:stageOnLeft';

const DEFAULT_UI_SCALE = 1;
const DEFAULT_MOTION_PREFERENCE = 'system';
const DEFAULT_MODAL_BLUR_ENABLED = true;
const DEFAULT_FORCE_ACCENT_IN_DARK_MODE = false;
const DEFAULT_SPRITE_SELECTOR_DENSITY = 'comfortable';
const DEFAULT_STAGE_ON_LEFT = false;

const canUseStorage = () => typeof window !== 'undefined' && Boolean(window.localStorage);

const readCategoryDragSetting = () => !canUseStorage() || window.localStorage.getItem(CATEGORY_DRAG_KEY) !== '0';
const writeCategoryDragSetting = enabled => {
    if (canUseStorage()) window.localStorage.setItem(CATEGORY_DRAG_KEY, enabled ? '1' : '0');
};
const readCategoryOrderKey = () => (canUseStorage() && window.localStorage.getItem(CATEGORY_ORDER_KEY)) || '';
const decodeCategoryOrder = key => key ? key.split(' ').map(decodeURIComponent) : [];
const writeCategoryOrder = ids => {
    if (canUseStorage()) window.localStorage.setItem(CATEGORY_ORDER_KEY, ids.map(encodeURIComponent).join(' '));
};

const readUiScaleSetting = () => {
    if (!canUseStorage()) return DEFAULT_UI_SCALE;
    const stored = window.localStorage.getItem(UI_SCALE_STORAGE_KEY);
    if (stored === null || stored.trim() === '') return DEFAULT_UI_SCALE;
    const parsed = Number(stored);
    if (!isFinite(parsed)) return DEFAULT_UI_SCALE;
    return Math.min(1.15, Math.max(0.85, parsed));
};

const writeUiScaleSetting = value => {
    if (!canUseStorage()) return;
    const clamped = Math.min(1.15, Math.max(0.85, Number(value) || DEFAULT_UI_SCALE));
    window.localStorage.setItem(UI_SCALE_STORAGE_KEY, String(clamped));
};

const readMotionPreferenceSetting = () => {
    if (!canUseStorage()) return DEFAULT_MOTION_PREFERENCE;
    const value = window.localStorage.getItem(MOTION_STORAGE_KEY);
    if (value === 'full' || value === 'reduced' || value === 'system') return value;
    try {
        const legacy = JSON.parse(window.localStorage.getItem('tw:blocklyFeatureFlags'));
        if (legacy && legacy.enableModernFlyoutVisibilityAnimation === false) return 'reduced';
    } catch (error) {
        if (!(error instanceof SyntaxError)) throw error;
    }
    return DEFAULT_MOTION_PREFERENCE;
};

const writeMotionPreferenceSetting = value => {
    if (!canUseStorage()) return;
    window.localStorage.setItem(MOTION_STORAGE_KEY, value);
};

const jellyBlocksModeFromFlags = flags => {
    const mode = flags?.jellyBlocksMode;
    if (mode === 'subtle' || mode === 'violence' || mode === 'off') return mode;
    return flags?.enableJellyBlocks === true ? 'violence' : 'off';
};

const motionIsReduced = () => {
    const motion = readMotionPreferenceSetting();
    return motion === 'reduced' || (motion === 'system' && typeof window !== 'undefined' &&
        Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches));
};

const readModalBlurEnabledSetting = () => {
    if (!canUseStorage()) return DEFAULT_MODAL_BLUR_ENABLED;
    const value = window.localStorage.getItem(MODAL_BLUR_STORAGE_KEY);
    if (value === '0') return false;
    if (value === '1') return true;
    return DEFAULT_MODAL_BLUR_ENABLED;
};

const writeModalBlurEnabledSetting = enabled => {
    if (!canUseStorage()) return;
    window.localStorage.setItem(MODAL_BLUR_STORAGE_KEY, enabled ? '1' : '0');
};

const readForceAccentInDarkModeSetting = () => {
    if (!canUseStorage()) return DEFAULT_FORCE_ACCENT_IN_DARK_MODE;
    const value = window.localStorage.getItem(FORCE_ACCENT_IN_DARK_MODE_STORAGE_KEY);
    if (value === '1') return true;
    if (value === '0') return false;
    return DEFAULT_FORCE_ACCENT_IN_DARK_MODE;
};

const writeForceAccentInDarkModeSetting = enabled => {
    if (!canUseStorage()) return;
    window.localStorage.setItem(FORCE_ACCENT_IN_DARK_MODE_STORAGE_KEY, enabled ? '1' : '0');
};

const readSpriteSelectorDensitySetting = () => {
    if (!canUseStorage()) return DEFAULT_SPRITE_SELECTOR_DENSITY;
    const value = window.localStorage.getItem(SPRITE_SELECTOR_DENSITY_STORAGE_KEY);
    if (value === 'comfortable' || value === 'compact' || value === 'ultra') {
        return value;
    }

    // Migrate old boolean compact flag.
    if (window.localStorage.getItem(LEGACY_COMPACT_SELECTOR_STORAGE_KEY) === '1') {
        return 'compact';
    }
    return DEFAULT_SPRITE_SELECTOR_DENSITY;
};

const writeSpriteSelectorDensitySetting = value => {
    if (!canUseStorage()) return;
    const next = value === 'compact' || value === 'ultra' ? value : 'comfortable';
    window.localStorage.setItem(SPRITE_SELECTOR_DENSITY_STORAGE_KEY, next);
    // Keep compatibility with existing compact consumers.
    window.localStorage.setItem(LEGACY_COMPACT_SELECTOR_STORAGE_KEY, next === 'comfortable' ? '0' : '1');
};

const readRememberToolboxCategorySetting = () => {
    if (!canUseStorage()) return false;
    return window.localStorage.getItem(REMEMBER_TOOLBOX_CATEGORY_STORAGE_KEY) === '1';
};

const readLegacyToolboxSetting = () =>
    canUseStorage() && window.localStorage.getItem(LEGACY_TOOLBOX_STORAGE_KEY) === '1';

const writeLegacyToolboxSetting = enabled => {
    if (canUseStorage()) window.localStorage.setItem(LEGACY_TOOLBOX_STORAGE_KEY, enabled ? '1' : '0');
};

const writeRememberToolboxCategorySetting = enabled => {
    if (!canUseStorage()) return;
    window.localStorage.setItem(REMEMBER_TOOLBOX_CATEGORY_STORAGE_KEY, enabled ? '1' : '0');
};

const readLastToolboxCategorySetting = () => {
    if (!canUseStorage()) return null;
    const value = window.localStorage.getItem(LAST_TOOLBOX_CATEGORY_STORAGE_KEY);
    return value || null;
};

const writeLastToolboxCategorySetting = categoryId => {
    if (!canUseStorage()) return;
    if (!categoryId) {
        window.localStorage.removeItem(LAST_TOOLBOX_CATEGORY_STORAGE_KEY);
        return;
    }
    window.localStorage.setItem(LAST_TOOLBOX_CATEGORY_STORAGE_KEY, categoryId);
};

const readStageOnLeftSetting = () => {
    if (!canUseStorage()) return DEFAULT_STAGE_ON_LEFT;
    const value = window.localStorage.getItem(STAGE_ON_LEFT_STORAGE_KEY);
    if (value === '1') return true;
    if (value === '0') return false;
    return DEFAULT_STAGE_ON_LEFT;
};

const writeStageOnLeftSetting = enabled => {
    if (!canUseStorage()) return;
    window.localStorage.setItem(STAGE_ON_LEFT_STORAGE_KEY, enabled ? '1' : '0');
};

const setFlyoutHoverOverflow = (flyout, enabled) => {
    if (!flyout || typeof flyout.declipOnHover_ !== 'boolean' || flyout.declipOnHover_ === enabled) return;
    flyout.declipOnHover_ = enabled;
    if (!enabled) flyout.handleMouseLeave_();
    flyout.setMetrics_({}); // Resize the clip rectangle without changing the scroll position.
};

const applyGlobalUiPreferences = () => {
    if (typeof document === 'undefined') return;

    const root = document.documentElement;
    const uiScale = readUiScaleSetting();
    const modalBlurEnabled = readModalBlurEnabledSetting();

    root.style.setProperty('--tw-editor-ui-scale', String(uiScale));

    const reduced = motionIsReduced();
    root.toggleAttribute('data-tw-reduced-motion', reduced);
    if (window.ScratchBlocks && window.ScratchBlocks.FeatureFlags) {
        window.ScratchBlocks.FeatureFlags.enableModernFlyoutVisibilityAnimation = !reduced;
        const flyout = window.ScratchBlocks.mainWorkspace?.getToolbox()?.flyout_;
        flyout?.refreshModernUiState_?.();
    }

    root.style.setProperty('--tw-modal-backdrop-filter', modalBlurEnabled ? 'blur(3px)' : 'none');
};

export {
    DEFAULT_FORCE_ACCENT_IN_DARK_MODE,
    DEFAULT_MODAL_BLUR_ENABLED,
    DEFAULT_MOTION_PREFERENCE,
    DEFAULT_SPRITE_SELECTOR_DENSITY,
    DEFAULT_STAGE_ON_LEFT,
    DEFAULT_UI_SCALE,
    applyGlobalUiPreferences,
    motionIsReduced,
    jellyBlocksModeFromFlags,
    setFlyoutHoverOverflow,
    readLastToolboxCategorySetting,
    readLegacyToolboxSetting,
    readForceAccentInDarkModeSetting,
    readModalBlurEnabledSetting,
    readMotionPreferenceSetting,
    readRememberToolboxCategorySetting,
    readCategoryDragSetting,
    writeCategoryDragSetting,
    readCategoryOrderKey,
    decodeCategoryOrder,
    writeCategoryOrder,
    readStageOnLeftSetting,
    readSpriteSelectorDensitySetting,
    readUiScaleSetting,
    writeForceAccentInDarkModeSetting,
    writeLastToolboxCategorySetting,
    writeLegacyToolboxSetting,
    writeModalBlurEnabledSetting,
    writeMotionPreferenceSetting,
    writeRememberToolboxCategorySetting,
    writeStageOnLeftSetting,
    writeSpriteSelectorDensitySetting,
    writeUiScaleSetting
};
