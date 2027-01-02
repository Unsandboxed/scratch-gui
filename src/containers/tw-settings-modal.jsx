import PropTypes from 'prop-types';
import React from 'react';
import {defineMessages, injectIntl, intlShape} from 'react-intl';
import bindAll from 'lodash.bindall';
import {connect} from 'react-redux';
import {closeSettingsModal} from '../reducers/modals';
import {setTheme} from '../reducers/theme';
import {refreshUiPreferences} from '../reducers/tw';
import {Theme} from '../lib/themes';
import {detectTheme, persistTheme} from '../lib/themes/themePersistance';
import SettingsModalComponent from '../components/tw-settings-modal/settings-modal.jsx';
import {defaultStageSize} from '../reducers/custom-stage-size';
import {
    DEFAULT_FORCE_ACCENT_IN_DARK_MODE,
    DEFAULT_MODAL_BLUR_ENABLED,
    appearanceEffects,
    workspaceEffects,
    DEFAULT_SPRITE_SELECTOR_DENSITY,
    DEFAULT_STAGE_ON_LEFT,
    DEFAULT_UI_SCALE,
    applyGlobalUiPreferences,
    jellyBlocksModeFromFlags,
    readForceAccentInDarkModeSetting,
    readModalBlurEnabledSetting,
    setFlyoutHoverOverflow,
    readLegacyToolboxSetting,
    readMotionEffect,
    readRememberToolboxCategorySetting,
    readCategoryDragSetting,
    readCategoryOrderKey,
    writeCategoryDragSetting,
    writeCategoryOrder,
    readStageOnLeftSetting,
    readSpriteSelectorDensitySetting,
    readUiScaleSetting,
    writeForceAccentInDarkModeSetting,
    writeModalBlurEnabledSetting,
    writeLegacyToolboxSetting,
    writeMotionEffect,
    writeRememberToolboxCategorySetting,
    writeStageOnLeftSetting,
    writeSpriteSelectorDensitySetting,
    writeUiScaleSetting
} from '../lib/tw-ui-preferences';

const THEME_MODE_SYSTEM = 'system';
const BLOCKLY_FEATURE_FLAGS_STORAGE_KEY = 'tw:blocklyFeatureFlags';
const BLOCKLY_WORKSPACE_SETTINGS_STORAGE_KEY = 'tw:blocklyWorkspaceSettings';

const SNAP_STRENGTH_DEFAULT = 'normal';
const FLYOUT_PREVIEW_SIZE_DEFAULT = 'normal';
const CONFIRM_LARGE_STACK_DELETE_DEFAULT = false;
const CONFIRM_LARGE_STACK_DELETE_THRESHOLD = 10;

const SNAP_STRENGTH_VALUES = ['soft', 'normal', 'strong'];
const FLYOUT_PREVIEW_SIZE_VALUES = ['small', 'normal', 'large'];
const LARGE_DELETE_CONFIRM_PATCH_VERSION = 2;

const TOOLBOX_FLAG_DEFAULTS = {
    enableFlyoutHoverOverflow: true,
    enableModernCategoryDeselect: true,
    enableModernFlyoutScrollToTopChevron: true,
    enableModernFlyoutEdgeFade: true,
    enableModernToolboxDeleteOverlay: true,
    enableCategoryScrollOffsetMemory: true
};
const BLOCK_FLAG_DEFAULTS = {
    editorSounds: false,
    enableJoinedStackCorners: false,
    prependExtender: false,
    jellyBlocksMode: 'off',
    enableExtensionBlockIconURIs: true
};
const BLOCKLY_FEATURE_FLAG_DEFAULTS = {...TOOLBOX_FLAG_DEFAULTS, ...BLOCK_FLAG_DEFAULTS};

const BLOCKLY_WORKSPACE_SETTINGS_DEFAULTS = {
    snapStrength: SNAP_STRENGTH_DEFAULT,
    flyoutPreviewSize: FLYOUT_PREVIEW_SIZE_DEFAULT,
    confirmLargeStackDelete: CONFIRM_LARGE_STACK_DELETE_DEFAULT
};

const SNAP_STRENGTH_CONFIG = {
    soft: {snapRadius: 38, connectingSnapRadius: 54},
    normal: {snapRadius: 48, connectingSnapRadius: 68},
    strong: {snapRadius: 60, connectingSnapRadius: 85}
};

const FLYOUT_PREVIEW_SIZE_SCALE = {
    small: 0.88,
    normal: 1,
    large: 1.14
};

const themesAreEquivalent = (left, right) => Boolean(left && right) &&
    left.accent === right.accent &&
    left.gui === right.gui &&
    left.blocks === right.blocks &&
    left.style === right.style;

const normalizeThemeInput = (theme, fallbackTheme) => {
    if (theme instanceof Theme) {
        return theme;
    }

    if (theme && typeof theme === 'object') {
        return new Theme(theme.accent, theme.gui, theme.blocks, theme.style);
    }

    return fallbackTheme;
};

const cloneTheme = theme => new Theme(theme.accent, theme.gui, theme.blocks, theme.style);

const commitTheme = (dispatch, nextThemeInput, currentThemeInput, options = {}) => {
    const {forceDispatch = false} = options;
    const fallbackTheme = detectTheme();
    const currentTheme = normalizeThemeInput(currentThemeInput, fallbackTheme);
    const normalizedNextTheme = normalizeThemeInput(nextThemeInput, fallbackTheme);
    const nextTheme = cloneTheme(normalizedNextTheme);

    if (!forceDispatch && themesAreEquivalent(nextTheme, currentTheme)) {
        return;
    }

    dispatch(setTheme(nextTheme));
    persistTheme(nextTheme);
};

const readBlocklyWorkspaceSettings = () => {
    const result = {...BLOCKLY_WORKSPACE_SETTINGS_DEFAULTS};
    if (typeof window === 'undefined' || !window.localStorage) return result;

    try {
        const raw = window.localStorage.getItem(BLOCKLY_WORKSPACE_SETTINGS_STORAGE_KEY);
        if (!raw) return result;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return result;

        if (SNAP_STRENGTH_VALUES.includes(parsed.snapStrength)) {
            result.snapStrength = parsed.snapStrength;
        }
        if (FLYOUT_PREVIEW_SIZE_VALUES.includes(parsed.flyoutPreviewSize)) {
            result.flyoutPreviewSize = parsed.flyoutPreviewSize;
        }
        if (typeof parsed.confirmLargeStackDelete === 'boolean') {
            result.confirmLargeStackDelete = parsed.confirmLargeStackDelete;
        }
    } catch (e) {
        // ignore malformed storage
    }

    return result;
};

const writeBlocklyWorkspaceSettings = settings => {
    if (typeof window === 'undefined' || !window.localStorage) return;

    const toPersist = {};
    if (settings.snapStrength !== BLOCKLY_WORKSPACE_SETTINGS_DEFAULTS.snapStrength) {
        toPersist.snapStrength = settings.snapStrength;
    }
    if (settings.flyoutPreviewSize !== BLOCKLY_WORKSPACE_SETTINGS_DEFAULTS.flyoutPreviewSize) {
        toPersist.flyoutPreviewSize = settings.flyoutPreviewSize;
    }
    if (settings.confirmLargeStackDelete !== BLOCKLY_WORKSPACE_SETTINGS_DEFAULTS.confirmLargeStackDelete) {
        toPersist.confirmLargeStackDelete = settings.confirmLargeStackDelete;
    }

    if (Object.keys(toPersist).length === 0) {
        window.localStorage.removeItem(BLOCKLY_WORKSPACE_SETTINGS_STORAGE_KEY);
        return;
    }
    window.localStorage.setItem(BLOCKLY_WORKSPACE_SETTINGS_STORAGE_KEY, JSON.stringify(toPersist));
};

const getWorkspaceSettingsScale = scratchBlocks => {
    const sizeKey = scratchBlocks.FeatureFlags && scratchBlocks.FeatureFlags.twFlyoutPreviewSize;
    return FLYOUT_PREVIEW_SIZE_SCALE[sizeKey] || FLYOUT_PREVIEW_SIZE_SCALE.normal;
};

const applyFlyoutPreviewScale = (flyout, scratchBlocks) => {
    if (!flyout || !flyout.workspace_) return;

    const scaleFactor = getWorkspaceSettingsScale(scratchBlocks);

    // Keep Blockly's native flyout scale as the baseline.
    if (typeof flyout.__twNativeScale !== 'number' || !Number.isFinite(flyout.__twNativeScale)) {
        flyout.__twNativeScale = Number(flyout.workspace_.scale) || 1;
    }

    if (scaleFactor === 1) {
        flyout.workspace_.scale = flyout.__twNativeScale;
        return;
    }

    flyout.workspace_.scale = flyout.__twNativeScale * scaleFactor;
};

const applyWorkspaceFlyoutScale = scratchBlocks => {
    const workspace = scratchBlocks.mainWorkspace;
    const toolbox = workspace && workspace.getToolbox ? workspace.getToolbox() : null;
    const flyout = toolbox && toolbox.flyout_;
    if (!flyout || !flyout.workspace_) return;

    applyFlyoutPreviewScale(flyout, scratchBlocks);
    if (typeof flyout.reflow === 'function') {
        flyout.reflow();
    }

    // Rebuild currently visible flyout blocks so preview size changes are reflected immediately.
    if (toolbox && typeof toolbox.refreshSelection === 'function') {
        toolbox.refreshSelection();
    }
};

const patchScratchBlocksWorkspaceBehavior = scratchBlocks => {
    if (scratchBlocks.__twWorkspaceSettingsPatched) return;
    scratchBlocks.__twWorkspaceSettingsPatched = true;

    const patchFlyoutType = FlyoutCtor => {
        if (!FlyoutCtor || !FlyoutCtor.prototype || FlyoutCtor.prototype.__twFlyoutScalePatched) {
            return;
        }
        FlyoutCtor.prototype.__twFlyoutScalePatched = true;

        const originalInit = FlyoutCtor.prototype.init;
        FlyoutCtor.prototype.init = function (targetWorkspace) {
            originalInit.call(this, targetWorkspace);

            // Capture the flyout's native scale so "normal" matches Blockly defaults.
            this.__twNativeScale = this.workspace_ && Number(this.workspace_.scale) ? Number(this.workspace_.scale) : 1;
            applyFlyoutPreviewScale(this, scratchBlocks);
        };

        const originalReflowInternal = FlyoutCtor.prototype.reflowInternal_;
        if (typeof originalReflowInternal === 'function') {
            FlyoutCtor.prototype.reflowInternal_ = function (blocks) {
                if (this.workspace_) {
                    applyFlyoutPreviewScale(this, scratchBlocks);
                }
                return originalReflowInternal.call(this, blocks);
            };
        }
    };

    patchFlyoutType(scratchBlocks.VerticalFlyout);
    patchFlyoutType(scratchBlocks.HorizontalFlyout);

    const BlockDragger = scratchBlocks.BlockDragger;
    if (BlockDragger && BlockDragger.prototype &&
        BlockDragger.prototype.__twLargeDeleteConfirmPatchVersion !== LARGE_DELETE_CONFIRM_PATCH_VERSION) {
        BlockDragger.prototype.__twLargeDeleteConfirmPatchVersion = LARGE_DELETE_CONFIRM_PATCH_VERSION;

        const originalEndBlockDrag = BlockDragger.prototype.endBlockDrag;
        BlockDragger.prototype.endBlockDrag = function (e, currentDragDeltaXY) {
            const featureFlags = scratchBlocks.FeatureFlags || {};
            if (this.wouldDeleteBlock_ && featureFlags.twConfirmLargeStackDelete) {
                const stackSize = this.draggingBlock_ && this.draggingBlock_.getDescendants ?
                    this.draggingBlock_.getDescendants(false).length : 0;
                if (stackSize >= CONFIRM_LARGE_STACK_DELETE_THRESHOLD) {
                    const shouldDelete = window.confirm && window.confirm(
                        `Delete this stack of ${stackSize} blocks?`
                    );
                    if (!shouldDelete) {
                        const manager = this.draggedConnectionManager_;
                        if (manager && typeof manager.wouldDeleteBlock === 'function') {
                            const originalWouldDeleteBlock = manager.wouldDeleteBlock;
                            manager.wouldDeleteBlock = () => false;
                            try {
                                return originalEndBlockDrag.call(this, e, currentDragDeltaXY);
                            } finally {
                                manager.wouldDeleteBlock = originalWouldDeleteBlock;
                            }
                        }
                        return originalEndBlockDrag.call(this, e, currentDragDeltaXY);
                    }
                }
            }
            return originalEndBlockDrag.call(this, e, currentDragDeltaXY);
        };
    }
};

const applyBlocklyWorkspaceSettings = settings => {
    if (typeof window === 'undefined') return;
    const scratchBlocks = window.ScratchBlocks;
    if (!scratchBlocks) return;

    patchScratchBlocksWorkspaceBehavior(scratchBlocks);

    scratchBlocks.FeatureFlags = scratchBlocks.FeatureFlags || {};
    scratchBlocks.FeatureFlags.twSnapStrength = settings.snapStrength;
    scratchBlocks.FeatureFlags.twFlyoutPreviewSize = settings.flyoutPreviewSize;
    scratchBlocks.FeatureFlags.twConfirmLargeStackDelete = settings.confirmLargeStackDelete;

    const snapConfig = SNAP_STRENGTH_CONFIG[settings.snapStrength] || SNAP_STRENGTH_CONFIG.normal;
    scratchBlocks.SNAP_RADIUS = snapConfig.snapRadius;
    scratchBlocks.CONNECTING_SNAP_RADIUS = snapConfig.connectingSnapRadius;

    applyWorkspaceFlyoutScale(scratchBlocks);
};

const resetBlocklyWorkspaceSettings = (defaults = BLOCKLY_WORKSPACE_SETTINGS_DEFAULTS) => {
    const settings = {...readBlocklyWorkspaceSettings(), ...defaults};
    writeBlocklyWorkspaceSettings(settings);
    applyBlocklyWorkspaceSettings(settings);
};

const readBlocklyFeatureFlagSettings = () => {
    const result = {...BLOCKLY_FEATURE_FLAG_DEFAULTS};
    if (typeof window === 'undefined' || !window.localStorage) return result;

    try {
        const raw = window.localStorage.getItem(BLOCKLY_FEATURE_FLAGS_STORAGE_KEY);
        if (!raw) return result;
        const parsed = JSON.parse(raw);

        if (!parsed || typeof parsed !== 'object') return result;
        for (const key of Object.keys(BLOCKLY_FEATURE_FLAG_DEFAULTS)) {
            if (key === 'jellyBlocksMode') {
                result[key] = jellyBlocksModeFromFlags(parsed);
            } else if (typeof parsed[key] === 'boolean') {
                result[key] = parsed[key];
            }
        }
    } catch (e) {
        // ignore malformed storage
    }

    return result;
};

const writeBlocklyFeatureFlagSettings = settings => {
    if (typeof window === 'undefined' || !window.localStorage) return;

    const toPersist = {};
    for (const key of Object.keys(BLOCKLY_FEATURE_FLAG_DEFAULTS)) {
        if (settings[key] !== BLOCKLY_FEATURE_FLAG_DEFAULTS[key]) {
            toPersist[key] = settings[key];
        }
    }

    if (Object.keys(toPersist).length === 0) {
        window.localStorage.removeItem(BLOCKLY_FEATURE_FLAGS_STORAGE_KEY);
        return;
    }
    window.localStorage.setItem(BLOCKLY_FEATURE_FLAGS_STORAGE_KEY, JSON.stringify(toPersist));
};

const applyBlocklyFeatureFlags = settings => {
    if (typeof window === 'undefined') return;
    const scratchBlocks = window.ScratchBlocks;
    if (!scratchBlocks) return;

    scratchBlocks.FeatureFlags = scratchBlocks.FeatureFlags || {};
    Object.assign(scratchBlocks.FeatureFlags, settings);

    const workspace = scratchBlocks.mainWorkspace;
    scratchBlocks.WORKSPACE_SOUNDS_ENABLED = settings.editorSounds;
    if (settings.editorSounds && workspace && !workspace.options.hasSounds) {
        scratchBlocks.inject.loadSounds_(workspace.options.pathToMedia, workspace);
        workspace.options.hasSounds = true;
    }
    if (scratchBlocks.ExtenderMutation.PREPEND_EXTENDER !== settings.prependExtender) {
        scratchBlocks.ExtenderMutation.setStartExtenderState(settings.prependExtender, workspace);
    }
    const toolbox = workspace && workspace.getToolbox ? workspace.getToolbox() : null;
    if (toolbox && toolbox.refreshModernUiState_) toolbox.refreshModernUiState_();
    setFlyoutHoverOverflow(toolbox && toolbox.flyout_, settings.enableFlyoutHoverOverflow);
    if (toolbox && toolbox.updateDeleteOverlayBounds_) toolbox.updateDeleteOverlayBounds_();
    if (toolbox && toolbox.flyout_ && toolbox.flyout_.refreshModernUiState_) {
        toolbox.flyout_.refreshModernUiState_();
    }
};

const resetBlocklyFeatureFlags = (defaults = BLOCKLY_FEATURE_FLAG_DEFAULTS) => {
    const settings = {...readBlocklyFeatureFlagSettings(), ...defaults};
    writeBlocklyFeatureFlagSettings(settings);
    applyBlocklyFeatureFlags(settings);
};

const messages = defineMessages({
    newFramerate: {
        defaultMessage: 'New framerate:',
        description: 'Prompt shown to choose a new framerate',
        id: 'tw.menuBar.newFramerate'
    }
});

class UsernameModal extends React.Component {
    constructor (props) {
        super(props);
        bindAll(this, [
            'handleFramerateChange',
            'handleCustomizeFramerate',
            'handleHighQualityPenChange',
            'handleInterpolationChange',
            'handleStickyCameraChange',
            'handleInfiniteClonesChange',
            'handleEnableFencingChange',
            'handleRemoveLimitsChange',
            'handleWarpTimerChange',
            'handleStageWidthChange',
            'handleStageHeightChange',
            'handleDisableCompilerChange',
            'handleStoreProjectOptions',
            'handleThemeChange',
            'handleResetThemeModeToSystem',
            'handleSetBlocklyFeatureFlag',
            'handleSetTurboMode',
            'handleSetInfiniteClones',
            'handleSetCloneLimit',
            'handleResetProjectSettings',
            'handleApplyStagePreset',
            'handleSetUiScale',
            'handleSetModalBlurEnabled',
            'handleSetSpriteSelectorDensity',
            'handleSetRememberToolboxCategory',
            'handleResetBlocklyFeatureFlags',
            'handleSetSnapStrength',
            'handleSetFlyoutPreviewSize',
            'handleSetConfirmLargeStackDelete',
            'handleResetWorkspaceSettings'
        ]);
    }
    componentDidMount () {
        applyBlocklyFeatureFlags(readBlocklyFeatureFlagSettings());
        applyBlocklyWorkspaceSettings(readBlocklyWorkspaceSettings());
    }
    handleFramerateChange (e) {
        this.props.vm.setFramerate(e.target.checked ? 30 : 60);
    }
    async handleCustomizeFramerate () {
        // prompt() returns Promise in desktop app
        const newFramerate = await prompt(this.props.intl.formatMessage(messages.newFramerate), this.props.framerate);
        const parsed = parseFloat(newFramerate);
        if (isFinite(parsed)) {
            this.props.vm.setFramerate(parsed);
        }
    }
    handleHighQualityPenChange (e) {
        this.props.vm.renderer.setUseHighQualityRender(e.target.checked);
    }
    handleInterpolationChange (e) {
        this.props.vm.setInterpolation(e.target.checked);
    }
    handleStickyCameraChange (e) {
        this.props.vm.setRuntimeOptions({
            stickyCamera: e.target.checked
        });
    }
    handleInfiniteClonesChange (e) {
        this.props.vm.setRuntimeOptions({
            maxClones: e.target.checked ? Infinity : 300
        });
    }
    handleEnableFencingChange (e) {
        this.props.vm.setRuntimeOptions({
            fencing: e.target.checked
        });
    }
    handleRemoveLimitsChange (e) {
        this.props.vm.setRuntimeOptions({
            miscLimits: !e.target.checked
        });
    }
    handleWarpTimerChange (e) {
        this.props.vm.setCompilerOptions({
            warpTimer: e.target.checked
        });
    }
    handleDisableCompilerChange (e) {
        this.props.vm.setCompilerOptions({
            enabled: !e.target.checked
        });
    }
    handleStageWidthChange (value) {
        this.props.vm.setStageSize(value, this.props.customStageSize.height);
    }
    handleStageHeightChange (value) {
        this.props.vm.setStageSize(this.props.customStageSize.width, value);
    }
    handleStoreProjectOptions () {
        this.props.vm.storeProjectOptions();
    }
    handleSetTurboMode (enabled) {
        this.props.vm.setTurboMode(enabled);
    }
    handleSetInfiniteClones (enabled) {
        this.props.vm.setRuntimeOptions({
            maxClones: enabled ? Infinity : 300
        });
    }
    handleSetCloneLimit (value) {
        const parsed = Number(value);
        if (!isFinite(parsed)) return;
        const rounded = Math.max(1, Math.min(20000, Math.round(parsed)));
        this.props.vm.setRuntimeOptions({
            maxClones: rounded
        });
    }
    handleResetProjectSettings () {
        this.props.vm.setFramerate(60);
        this.props.vm.setInterpolation(false);
        this.props.vm.setTurboMode(false);
        this.props.vm.setRuntimeOptions({
            maxClones: 300,
            miscLimits: true,
            fencing: false,
            stickyCamera: true
        });
        this.props.vm.setCompilerOptions({
            enabled: true,
            warpTimer: false
        });
        if (this.props.vm.renderer && this.props.vm.renderer.setUseHighQualityRender) {
            this.props.vm.renderer.setUseHighQualityRender(false);
        }
        this.props.vm.setStageSize(defaultStageSize.width, defaultStageSize.height);
    }
    handleApplyStagePreset (width, height) {
        const nextWidth = Math.max(1, Math.min(1024, Math.round(width)));
        const nextHeight = Math.max(1, Math.min(1024, Math.round(height)));
        this.props.vm.setStageSize(nextWidth, nextHeight);
    }
    handleThemeChange (theme) {
        this.props.onChangeTheme(theme, this.props.theme);
    }
    handleResetThemeModeToSystem () {
        this.props.onResetThemeModeToSystem(this.props.theme);
    }
    handleSetSpriteSelectorDensity (density) {
        this.props.onSetSpriteSelectorDensity(density);
    }
    handleSetUiScale (value) {
        this.props.onSetUiScale(value);
    }
    handleSetModalBlurEnabled (enabled) {
        this.props.onSetModalBlurEnabled(enabled);
    }
    handleSetRememberToolboxCategory (enabled) {
        this.props.onSetRememberToolboxCategory(enabled);
    }
    handleSetBlocklyFeatureFlag (flagKey, enabled) {
        this.props.onSetBlocklyFeatureFlag(flagKey, enabled);
    }
    handleResetBlocklyFeatureFlags () {
        this.props.onResetBlocklyFeatureFlags();
    }
    handleSetSnapStrength (value) {
        this.props.onSetSnapStrength(value);
    }
    handleSetFlyoutPreviewSize (value) {
        this.props.onSetFlyoutPreviewSize(value);
    }
    handleSetConfirmLargeStackDelete (enabled) {
        this.props.onSetConfirmLargeStackDelete(enabled);
    }
    handleResetWorkspaceSettings () {
        this.props.onResetWorkspaceSettings();
    }
    render () {
        const {
            onClose,
            vm,
            ...props
        } = this.props;
        return (
            <SettingsModalComponent
                onClose={this.props.onClose}
                onFramerateChange={this.handleFramerateChange}
                onCustomizeFramerate={this.handleCustomizeFramerate}
                onHighQualityPenChange={this.handleHighQualityPenChange}
                onInterpolationChange={this.handleInterpolationChange}
                onStickyCameraChange={this.handleStickyCameraChange}
                onInfiniteClonesChange={this.handleInfiniteClonesChange}
                onEnableFencingChange={this.handleEnableFencingChange}
                onRemoveLimitsChange={this.handleRemoveLimitsChange}
                onWarpTimerChange={this.handleWarpTimerChange}
                onStageWidthChange={this.handleStageWidthChange}
                onStageHeightChange={this.handleStageHeightChange}
                onDisableCompilerChange={this.handleDisableCompilerChange}
                stageWidth={this.props.customStageSize.width}
                stageHeight={this.props.customStageSize.height}
                customStageSizeEnabled={
                    this.props.customStageSize.width !== defaultStageSize.width ||
                    this.props.customStageSize.height !== defaultStageSize.height
                }
                onStoreProjectOptions={this.handleStoreProjectOptions}
                onChangeTheme={this.handleThemeChange}
                onResetThemeModeToSystem={this.handleResetThemeModeToSystem}
                onSetSpriteSelectorDensity={this.handleSetSpriteSelectorDensity}
                onSetUiScale={this.handleSetUiScale}
                onSetModalBlurEnabled={this.handleSetModalBlurEnabled}
                onSetRememberToolboxCategory={this.handleSetRememberToolboxCategory}
                onSetBlocklyFeatureFlag={this.handleSetBlocklyFeatureFlag}
                onResetBlocklyFeatureFlags={this.handleResetBlocklyFeatureFlags}
                onSetSnapStrength={this.handleSetSnapStrength}
                onSetFlyoutPreviewSize={this.handleSetFlyoutPreviewSize}
                onSetConfirmLargeStackDelete={this.handleSetConfirmLargeStackDelete}
                onResetWorkspaceSettings={this.handleResetWorkspaceSettings}
                onResetAppearanceSettings={this.props.onResetAppearanceSettings}
                onResetBlocksSettings={this.props.onResetBlocksSettings}
                onSetTurboMode={this.handleSetTurboMode}
                onSetInfiniteClones={this.handleSetInfiniteClones}
                onSetCloneLimit={this.handleSetCloneLimit}
                onResetProjectSettings={this.handleResetProjectSettings}
                onApplyStagePreset={this.handleApplyStagePreset}
                {...props}
            />
        );
    }
}

UsernameModal.propTypes = {
    intl: intlShape,
    onClose: PropTypes.func,
    vm: PropTypes.shape({
        renderer: PropTypes.shape({
            setUseHighQualityRender: PropTypes.func
        }),
        setFramerate: PropTypes.func,
        setCompilerOptions: PropTypes.func,
        setInterpolation: PropTypes.func,
        setRuntimeOptions: PropTypes.func,
        setStageSize: PropTypes.func,
        storeProjectOptions: PropTypes.func
    }),
    isEmbedded: PropTypes.bool,
    framerate: PropTypes.number,
    highQualityPen: PropTypes.bool,
    interpolation: PropTypes.bool,
    stickyCamera: PropTypes.bool,
    infiniteClones: PropTypes.bool,
    enableFencing: PropTypes.bool,
    removeLimits: PropTypes.bool,
    warpTimer: PropTypes.bool,
    customStageSize: PropTypes.shape({
        width: PropTypes.number,
        height: PropTypes.number
    }),
    disableCompiler: PropTypes.bool,
    turboMode: PropTypes.bool,
    cloneLimit: PropTypes.number,
    uiScale: PropTypes.number,
    motionEffects: PropTypes.objectOf(PropTypes.bool),
    modalBlurEnabled: PropTypes.bool,
    spriteSelectorDensity: PropTypes.oneOf(['comfortable', 'compact', 'ultra']),
    rememberToolboxCategory: PropTypes.bool,
    stageOnLeft: PropTypes.bool,
    snapStrength: PropTypes.oneOf(SNAP_STRENGTH_VALUES),
    flyoutPreviewSize: PropTypes.oneOf(FLYOUT_PREVIEW_SIZE_VALUES),
    confirmLargeStackDelete: PropTypes.bool,
    initialCategory: PropTypes.string,
    blocklyFeatureFlags: PropTypes.objectOf(PropTypes.oneOfType([PropTypes.bool, PropTypes.oneOf(['off', 'subtle', 'violence'])])),
    onChangeTheme: PropTypes.func,
    onResetThemeModeToSystem: PropTypes.func,
    onSetSpriteSelectorDensity: PropTypes.func,
    onSetUiScale: PropTypes.func,
    onSetModalBlurEnabled: PropTypes.func,
    onSetMotionEffect: PropTypes.func,
    onSetRememberToolboxCategory: PropTypes.func,
    onSetStageOnLeft: PropTypes.func,
    onResetAppearanceSettings: PropTypes.func,
    onResetBlocksSettings: PropTypes.func,
    onSetBlocklyFeatureFlag: PropTypes.func,
    onResetBlocklyFeatureFlags: PropTypes.func,
    theme: PropTypes.object,
    themeModeSelection: PropTypes.string
};

const mapStateToProps = state => ({
    vm: state.scratchGui.vm,
    initialCategory: state.scratchGui.modals.settingsModalCategory,
    isEmbedded: state.scratchGui.mode.isEmbedded,
    framerate: state.scratchGui.tw.framerate,
    highQualityPen: state.scratchGui.tw.highQualityPen,
    interpolation: state.scratchGui.tw.interpolation,
    stickyCamera: state.scratchGui.tw.runtimeOptions.stickyCamera,
    infiniteClones: state.scratchGui.tw.runtimeOptions.maxClones === Infinity,
    enableFencing: state.scratchGui.tw.runtimeOptions.fencing,
    removeLimits: !state.scratchGui.tw.runtimeOptions.miscLimits,
    warpTimer: state.scratchGui.tw.compilerOptions.warpTimer,
    turboMode: state.scratchGui.vmStatus.turbo,
    cloneLimit: Number.isFinite(state.scratchGui.tw.runtimeOptions.maxClones) ?
        state.scratchGui.tw.runtimeOptions.maxClones :
        300,
    customStageSize: state.scratchGui.customStageSize,
    disableCompiler: !state.scratchGui.tw.compilerOptions.enabled,
    spriteSelectorDensity: readSpriteSelectorDensitySetting(),
    uiScale: readUiScaleSetting(),
    modalBlurEnabled: readModalBlurEnabledSetting(),
    legacyToolbox: readLegacyToolboxSetting(),
    forceAccentInDarkMode: readForceAccentInDarkModeSetting(),
    motionEffects: Object.fromEntries([...appearanceEffects, ...workspaceEffects].map(key => [key, readMotionEffect(key)])),
    rememberToolboxCategory: readRememberToolboxCategorySetting(),
    categoryDrag: readCategoryDragSetting(),
    hasCategoryOrder: Boolean(readCategoryOrderKey()),
    stageOnLeft: readStageOnLeftSetting(),
    ...readBlocklyWorkspaceSettings(),
    blocklyFeatureFlags: readBlocklyFeatureFlagSettings(),
    theme: state.scratchGui.theme.theme,
    themeModeSelection: state.scratchGui.theme.theme.gui === detectTheme().gui ?
        THEME_MODE_SYSTEM :
        state.scratchGui.theme.theme.gui
});

const mapDispatchToProps = dispatch => ({
    onClose: () => dispatch(closeSettingsModal()),
    onChangeTheme: (theme, currentTheme) => {
        commitTheme(dispatch, theme, currentTheme);
    },
    onResetThemeModeToSystem: currentTheme => {
        const detectedTheme = detectTheme();
        const preservedTheme = normalizeThemeInput(currentTheme, detectedTheme);
        const nextTheme = new Theme(
            preservedTheme.accent,
            detectedTheme.gui,
            preservedTheme.blocks,
            preservedTheme.style
        );
        commitTheme(dispatch, nextTheme, currentTheme);
    },
    onSetSpriteSelectorDensity: density => {
        writeSpriteSelectorDensitySetting(density);
        dispatch(refreshUiPreferences());
    },
    onSetUiScale: value => {
        writeUiScaleSetting(value);
        applyGlobalUiPreferences();

        if (typeof window !== 'undefined') {
            // UI scale uses CSS zoom; force a full layout + Blockly metrics refresh.
            window.dispatchEvent(new Event('resize'));

            const scratchBlocks = window.ScratchBlocks;
            const workspace = scratchBlocks && scratchBlocks.mainWorkspace;
            if (workspace && typeof workspace.resize === 'function') {
                workspace.resize();
            }

            const toolbox = workspace && workspace.getToolbox ? workspace.getToolbox() : null;
            if (toolbox && typeof toolbox.refreshSelection === 'function') {
                toolbox.refreshSelection();
            }
        }

        dispatch(refreshUiPreferences());
    },
    onSetModalBlurEnabled: enabled => {
        writeModalBlurEnabledSetting(Boolean(enabled));
        applyGlobalUiPreferences();
        dispatch(refreshUiPreferences());
    },
    onSetLegacyToolbox: enabled => {
        writeLegacyToolboxSetting(enabled);
        dispatch(refreshUiPreferences());
    },
    onSetForceAccentInDarkMode: (enabled, currentTheme) => {
        writeForceAccentInDarkModeSetting(Boolean(enabled));
        const baseTheme = normalizeThemeInput(currentTheme, detectTheme());
        const nextTheme = cloneTheme(baseTheme);
        commitTheme(dispatch, nextTheme, baseTheme, {forceDispatch: true});
        dispatch(refreshUiPreferences());
    },
    onSetMotionEffect: (key, enabled) => {
        writeMotionEffect(key, enabled);
        applyGlobalUiPreferences();
        dispatch(refreshUiPreferences());
    },
    onSetRememberToolboxCategory: enabled => {
        writeRememberToolboxCategorySetting(enabled);
        dispatch(refreshUiPreferences());
    },
    onSetStageOnLeft: enabled => {
        writeStageOnLeftSetting(Boolean(enabled));
        dispatch(refreshUiPreferences());
    },
    onResetLayoutSettings: () => {
        writeUiScaleSetting(DEFAULT_UI_SCALE);
        writeSpriteSelectorDensitySetting(DEFAULT_SPRITE_SELECTOR_DENSITY);
        writeStageOnLeftSetting(DEFAULT_STAGE_ON_LEFT);
        applyGlobalUiPreferences();
        dispatch(refreshUiPreferences());
    },
    onResetAppearanceSettings: currentTheme => {
        appearanceEffects.forEach(key => writeMotionEffect(key, true));
        writeModalBlurEnabledSetting(DEFAULT_MODAL_BLUR_ENABLED);
        writeForceAccentInDarkModeSetting(DEFAULT_FORCE_ACCENT_IN_DARK_MODE);

        if (typeof window !== 'undefined' && window.localStorage) {
            window.localStorage.removeItem('tw:theme');
        }

        applyGlobalUiPreferences();
        commitTheme(dispatch, detectTheme(), currentTheme, {forceDispatch: true});
        dispatch(refreshUiPreferences());
    },
    onResetBlocksSettings: () => {
        writeMotionEffect('wrap', true);
        writeMotionEffect('slide', true);
        resetBlocklyFeatureFlags(BLOCK_FLAG_DEFAULTS);
        resetBlocklyWorkspaceSettings({
            snapStrength: SNAP_STRENGTH_DEFAULT,
            confirmLargeStackDelete: CONFIRM_LARGE_STACK_DELETE_DEFAULT
        });
        applyGlobalUiPreferences();
        dispatch(refreshUiPreferences());
    },
    onResetToolboxSettings: () => {
        writeMotionEffect('toolbox', true);
        writeLegacyToolboxSetting(false);
        writeCategoryDragSetting(true);
        writeCategoryOrder([]);
        resetBlocklyFeatureFlags(TOOLBOX_FLAG_DEFAULTS);
        resetBlocklyWorkspaceSettings({flyoutPreviewSize: FLYOUT_PREVIEW_SIZE_DEFAULT});
        applyGlobalUiPreferences();
        dispatch(refreshUiPreferences());
    },
    onSetCategoryDrag: enabled => {
        writeCategoryDragSetting(enabled);
        dispatch(refreshUiPreferences());
    },
    onResetCategoryOrder: () => {
        writeCategoryOrder([]);
        dispatch(refreshUiPreferences());
    },
    onSetSnapStrength: value => {
        const snapStrength = SNAP_STRENGTH_VALUES.includes(value) ? value : SNAP_STRENGTH_DEFAULT;
        const nextSettings = {
            ...readBlocklyWorkspaceSettings(),
            snapStrength
        };
        writeBlocklyWorkspaceSettings(nextSettings);
        applyBlocklyWorkspaceSettings(nextSettings);
        dispatch(refreshUiPreferences());
    },
    onSetFlyoutPreviewSize: value => {
        const flyoutPreviewSize = FLYOUT_PREVIEW_SIZE_VALUES.includes(value) ? value : FLYOUT_PREVIEW_SIZE_DEFAULT;
        const nextSettings = {
            ...readBlocklyWorkspaceSettings(),
            flyoutPreviewSize
        };
        writeBlocklyWorkspaceSettings(nextSettings);
        applyBlocklyWorkspaceSettings(nextSettings);
        dispatch(refreshUiPreferences());
    },
    onSetConfirmLargeStackDelete: enabled => {
        const nextSettings = {
            ...readBlocklyWorkspaceSettings(),
            confirmLargeStackDelete: Boolean(enabled)
        };
        writeBlocklyWorkspaceSettings(nextSettings);
        applyBlocklyWorkspaceSettings(nextSettings);
        dispatch(refreshUiPreferences());
    },
    onResetWorkspaceSettings: () => {
        resetBlocklyWorkspaceSettings();
        dispatch(refreshUiPreferences());
    },
    onSetBlocklyFeatureFlag: (flagKey, enabled) => {
        const nextSettings = {
            ...readBlocklyFeatureFlagSettings(),
            [flagKey]: enabled
        };
        writeBlocklyFeatureFlagSettings(nextSettings);
        applyBlocklyFeatureFlags(nextSettings);
        if (flagKey === 'enableExtensionBlockIconURIs') {
            const vm = typeof window !== 'undefined' ? window.vm : null;
            if (vm && vm.extensionManager && vm.extensionManager.refreshBlocks) {
                vm.extensionManager.refreshBlocks();
            }
        }
        dispatch(refreshUiPreferences());
    },
    onResetBlocklyFeatureFlags: () => {
        resetBlocklyFeatureFlags();
        dispatch(refreshUiPreferences());
    }
});

export default injectIntl(connect(
    mapStateToProps,
    mapDispatchToProps
)(UsernameModal));
