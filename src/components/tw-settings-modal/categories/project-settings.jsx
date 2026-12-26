import {FormattedMessage, intlShape, injectIntl} from 'react-intl';
import PropTypes from 'prop-types';
import React from 'react';
import classNames from 'classnames';
import bindAll from 'lodash.bindall';
import FancyCheckbox from '../../tw-fancy-checkbox/checkbox.jsx';
import Input from '../../forms/input.jsx';
import BufferedInputHOC from '../../forms/buffered-input-hoc.jsx';
import FancyDropdown from '../../tw-fancy-dropdown/fancy-dropdown.jsx';
import DocumentationLink from '../../tw-documentation-link/documentation-link.jsx';
import helpIcon from '../help-icon.svg';
import styles from '../settings-modal.css';
import {APP_NAME} from '../../../lib/brand.js';

const BufferedInput = BufferedInputHOC(Input);

const STAGE_PRESET_OPTIONS = [
    {id: 'preset-4-3', width: 480, height: 360, label: '480x360 (4:3)'},
    {id: 'preset-16-9', width: 640, height: 360, label: '640x360 (16:9)'},
    {id: 'preset-square', width: 480, height: 480, label: '480x480 (1:1)'},
    {id: 'preset-mobile', width: 360, height: 640, label: '360x640 (9:16)'}
];

const includesQuery = (query, ...terms) => {
    const normalized = String(query || '').trim().toLowerCase();
    if (!normalized) return true;
    return terms.some(term => String(term || '').toLowerCase().includes(normalized));
};

const LearnMore = props => (
    <React.Fragment>
        {' '}
        <DocumentationLink {...props}>
            <FormattedMessage
                defaultMessage="Learn more."
                id="gui.alerts.cloudInfoLearnMore"
            />
        </DocumentationLink>
    </React.Fragment>
);

class UnwrappedSetting extends React.Component {
    constructor (props) {
        super(props);
        bindAll(this, [
            'handleClickHelp'
        ]);
        this.state = {
            helpVisible: false
        };
    }
    componentDidUpdate (prevProps) {
        if (this.props.active && !prevProps.active) {
            // eslint-disable-next-line react/no-did-update-set-state
            this.setState({
                helpVisible: true
            });
        }
    }
    handleClickHelp () {
        this.setState(prevState => ({
            helpVisible: !prevState.helpVisible
        }));
    }
    render () {
        const inlineSecondary = this.props.inlineSecondary && this.props.secondary;
        return (
            <div
                className={classNames(styles.setting, {
                    [styles.active]: this.props.active
                })}
            >
                <div className={styles.label}>
                    <div className={classNames(styles.primaryContent, {[styles.primaryInlineControl]: inlineSecondary})}>
                        {this.props.primary}
                    </div>
                    {inlineSecondary && (
                        <div className={styles.inlineControls}>
                            {this.props.secondary}
                        </div>
                    )}
                    {this.props.help && (
                        <button
                            className={styles.helpIcon}
                            onClick={this.handleClickHelp}
                            title={this.props.intl.formatMessage({
                                defaultMessage: 'Click for help',
                                description: 'Hover text of help icon in settings',
                                id: 'tw.settingsModal.help'
                            })}
                        >
                            <img
                                src={helpIcon}
                                draggable={false}
                            />
                        </button>
                    )}
                </div>
                {this.state.helpVisible && (
                    <div className={styles.detail}>
                        {this.props.help}
                        {this.props.slug && <LearnMore slug={this.props.slug} />}
                    </div>
                )}
                {!inlineSecondary && this.props.secondary}
            </div>
        );
    }
}
UnwrappedSetting.propTypes = {
    intl: intlShape,
    active: PropTypes.bool,
    help: PropTypes.node,
    inlineSecondary: PropTypes.bool,
    primary: PropTypes.node,
    secondary: PropTypes.node,
    slug: PropTypes.string
};
const Setting = injectIntl(UnwrappedSetting);

const BooleanSetting = ({value, onChange, label, ...props}) => (
    <Setting
        {...props}
        active={value}
        primary={
            <label className={styles.label}>
                <FancyCheckbox
                    className={styles.checkbox}
                    checked={value}
                    onChange={onChange}
                />
                {label}
            </label>
        }
    />
);
BooleanSetting.propTypes = {
    onChange: PropTypes.func.isRequired,
    value: PropTypes.bool.isRequired,
    label: PropTypes.node.isRequired
};

const Header = props => (
    <div className={styles.header}>
        {props.children}
        <div className={styles.divider} />
    </div>
);
Header.propTypes = {
    children: PropTypes.node
};

const HighQualityPen = props => (
    <BooleanSetting
        {...props}
        label={
            <FormattedMessage
                defaultMessage="High Quality Pen"
                description="High quality pen setting"
                id="tw.settingsModal.highQualityPen"
            />
        }
        help={
            <FormattedMessage
                defaultMessage="Allows pen projects to render at higher resolutions and disables some coordinate rounding in the editor. Not all projects benefit from this setting and it may impact performance."
                description="High quality pen setting help"
                id="tw.settingsModal.highQualityPenHelp"
            />
        }
        slug="high-quality-pen"
    />
);

const CustomFPS = props => (
    <BooleanSetting
        value={props.framerate !== 60}
        onChange={props.onChange}
        label={
            <FormattedMessage
                defaultMessage="30 FPS (Custom FPS)"
                description="FPS setting"
                id="tw.settingsModal.fps"
            />
        }
        help={
            <FormattedMessage
                defaultMessage="Runs scripts 30 times per second instead of 60. Most projects made in Scratch or TurboWarp will require this feature. {customFramerate}."
                description="FPS setting help"
                id="tw.settingsModal.fpsHelp"
                values={{
                    customFramerate: (
                        <a
                            onClick={props.onCustomizeFramerate}
                            tabIndex="0"
                        >
                            <FormattedMessage
                                defaultMessage="Click to use a framerate other than 30 or 60"
                                description="FPS settings help"
                                id="tw.settingsModal.fpsHelp.customFramerate"
                            />
                        </a>
                    )
                }}
            />
        }
        slug="custom-fps"
    />
);
CustomFPS.propTypes = {
    framerate: PropTypes.number,
    onChange: PropTypes.func,
    onCustomizeFramerate: PropTypes.func
};

const StickyCamera = props => (
    <BooleanSetting
        {...props}
        label={
            <FormattedMessage
                defaultMessage="Sticky Camera"
                description="Sticky camera setting"
                id="tw.settingsModal.stickyCamera"
            />
        }
        help={
            <FormattedMessage
                defaultMessage="Keeps the camera attached to the scene while scripts run, preventing sudden viewport snaps in some projects."
                description="Sticky camera setting help"
                id="tw.settingsModal.stickyCameraHelp"
            />
        }
        slug="sticky-camera"
    />
);

const Interpolation = props => (
    <BooleanSetting
        {...props}
        label={
            <FormattedMessage
                defaultMessage="Interpolation"
                description="Interpolation setting"
                id="tw.settingsModal.interpolation"
            />
        }
        help={
            <FormattedMessage
                defaultMessage="Smooths sprite movement between frames. This can improve motion at lower framerates."
                description="Interpolation setting help"
                id="tw.settingsModal.interpolationHelp"
            />
        }
        slug="interpolation"
    />
);

const EnableFencing = props => (
    <BooleanSetting
        {...props}
        label={
            <FormattedMessage
                defaultMessage="Enable Fencing"
                description="Enable fencing setting"
                id="tw.settingsModal.enableFencing"
            />
        }
        help={
            <FormattedMessage
                defaultMessage="Keeps sprites and effects inside stage boundaries in compatibility-sensitive projects."
                description="Enable fencing setting help"
                id="tw.settingsModal.enableFencingHelp"
            />
        }
        slug="fencing"
    />
);

const RemoveMiscLimits = props => (
    <BooleanSetting
        {...props}
        label={
            <FormattedMessage
                defaultMessage="Remove Miscellaneous Limits"
                description="Remove Miscellaneous Limits setting"
                id="tw.settingsModal.removeMiscLimits"
            />
        }
        help={
            <FormattedMessage
                defaultMessage="Removes sound effect limits and pen size limits."
                description="Remove Miscellaneous Limits setting help"
                id="tw.settingsModal.removeMiscLimitsHelp"
            />
        }
        slug="remove-misc-limits"
    />
);

const WarpTimer = props => (
    <BooleanSetting
        {...props}
        label={
            <FormattedMessage
                defaultMessage="Warp Timer"
                description="Warp Timer setting"
                id="tw.settingsModal.warpTimer"
            />
        }
        help={
            <FormattedMessage
                defaultMessage="Makes scripts check if they are stuck in a long or infinite loop and run at a low framerate instead of getting stuck until the loop finishes. This fixes most crashes but has a significant performance impact, so it's only enabled by default in the editor."
                description="Warp Timer help"
                id="tw.settingsModal.warpTimerHelp"
            />
        }
        slug="warp-timer"
    />
);

const DisableCompiler = props => (
    <BooleanSetting
        {...props}
        label={
            <FormattedMessage
                defaultMessage="Disable Compiler"
                description="Disable Compiler setting"
                id="tw.settingsModal.disableCompiler"
            />
        }
        help={
            <FormattedMessage
                defaultMessage="Disables the {APP_NAME} compiler. You may want to enable this while editing projects so that scripts update immediately. Otherwise, you should never enable this."
                description="Disable Compiler help"
                id="tw.settingsModal.disableCompilerHelp"
                values={{
                    APP_NAME
                }}
            />
        }
        slug="disable-compiler"
    />
);

const TurboMode = props => (
    <BooleanSetting
        {...props}
        label={(
            <FormattedMessage
                defaultMessage="Turbo Mode"
                description="Project setting label"
                id="tw.settingsModal.turboMode"
            />
        )}
        help={(
            <FormattedMessage
                defaultMessage="Runs scripts as fast as possible with reduced rendering frequency. Useful for simulations and stress tests."
                description="Project setting help"
                id="tw.settingsModal.turboModeHelp"
            />
        )}
        slug="turbo-mode"
    />
);

const CustomStageSize = ({
    customStageSizeEnabled,
    stageWidth,
    onStageWidthChange,
    stageHeight,
    onStageHeightChange
}) => (
    <Setting
        active={customStageSizeEnabled}
        primary={(
            <div className={classNames(styles.label, styles.customStageSize)}>
                <FormattedMessage
                    defaultMessage="Custom Stage Size:"
                    description="Custom Stage Size option"
                    id="tw.settingsModal.customStageSize"
                />
                <BufferedInput
                    value={stageWidth}
                    onSubmit={onStageWidthChange}
                    className={styles.customStageSizeInput}
                    type="number"
                    min="0"
                    max="1024"
                    step="1"
                />
                <span>{'x'}</span>
                <BufferedInput
                    value={stageHeight}
                    onSubmit={onStageHeightChange}
                    className={styles.customStageSizeInput}
                    type="number"
                    min="0"
                    max="1024"
                    step="1"
                />
            </div>
        )}
        secondary={
            (stageWidth >= 1000 || stageHeight >= 1000) && (
                <div className={styles.warning}>
                    <FormattedMessage
                        defaultMessage="Using a custom stage size this large is not recommended! Instead, use a lower size with the same aspect ratio and let fullscreen mode upscale it to match the user's display."
                        description="Warning about using stages that are too large in settings modal"
                        id="tw.settingsModal.largeStageWarning"
                    />
                    <LearnMore slug="custom-stage-size" />
                </div>
            )
        }
        help={(
            <FormattedMessage
                defaultMessage="Changes the size of the Scratch stage from 480x360 to something else. Try 640x360 to make the stage widescreen. Very few projects will handle this properly."
                description="Custom Stage Size option"
                id="tw.settingsModal.customStageSizeHelp"
            />
        )}
        slug="custom-stage-size"
    />
);
CustomStageSize.propTypes = {
    customStageSizeEnabled: PropTypes.bool,
    stageWidth: PropTypes.number,
    onStageWidthChange: PropTypes.func,
    stageHeight: PropTypes.number,
    onStageHeightChange: PropTypes.func
};

const StoreProjectOptions = ({onStoreProjectOptions}) => (
    <div className={styles.setting}>
        <div>
            <button
                onClick={onStoreProjectOptions}
                className={styles.button}
            >
                <FormattedMessage
                    defaultMessage="Store settings in project"
                    description="Button in settings modal"
                    id="tw.settingsModal.storeProjectOptions"
                />
            </button>
            <p>
                <FormattedMessage
                    defaultMessage="Stores the selected settings in the project so they will be automatically applied when Unsandboxed loads this project. Warp timer and disable compiler will not be saved."
                    description="Help text for the store settings in project button"
                    id="tw.settingsModal.storeProjectOptionsHelp"
                />
            </p>
        </div>
    </div>
);
StoreProjectOptions.propTypes = {
    onStoreProjectOptions: PropTypes.func
};

const StagePresetSetting = props => {
    const [lockAspectRatio, setLockAspectRatio] = React.useState(true);
    const currentRatio = props.stageHeight > 0 ? props.stageWidth / props.stageHeight : 4 / 3;

    const selectedPreset = React.useMemo(() => {
        const match = STAGE_PRESET_OPTIONS.find(option =>
            option.width === props.stageWidth && option.height === props.stageHeight
        );
        return match ? match.id : 'custom';
    }, [props.stageWidth, props.stageHeight]);

    const handlePresetChange = e => {
        const nextPreset = STAGE_PRESET_OPTIONS.find(option => option.id === e.target.value);
        if (!nextPreset) return;
        props.onApplyStagePreset(nextPreset.width, nextPreset.height);
    };

    return (
        <div className={styles.setting}>
            <div className={styles.label}>
                <span>
                    <FormattedMessage
                        defaultMessage="Stage Preset"
                        description="Stage preset label"
                        id="tw.settingsModal.stagePreset"
                    />
                </span>
                <FancyDropdown
                    className={styles.selectControl}
                    value={selectedPreset}
                    options={[
                        {
                            value: 'custom',
                            label: (
                                <FormattedMessage
                                    defaultMessage="Custom"
                                    description="Stage preset option"
                                    id="tw.settingsModal.stagePresetCustom"
                                />
                            )
                        },
                        ...STAGE_PRESET_OPTIONS.map(option => ({
                            value: option.id,
                            label: option.label
                        }))
                    ]}
                    onChange={handlePresetChange}
                    ariaLabel="Stage Preset"
                />
            </div>
            <label className={styles.settingInlineToggle}>
                <FancyCheckbox
                    className={styles.checkbox}
                    checked={lockAspectRatio}
                    onChange={e => setLockAspectRatio(e.target.checked)}
                />
                <FormattedMessage
                    defaultMessage="Lock aspect ratio"
                    description="Stage sizing option"
                    id="tw.settingsModal.lockAspectRatio"
                />
            </label>
            <div className={styles.inlineHint}>
                {lockAspectRatio ? `Current ratio ${currentRatio.toFixed(2)}:1` : null}
            </div>
        </div>
    );
};

StagePresetSetting.propTypes = {
    stageWidth: PropTypes.number,
    stageHeight: PropTypes.number,
    onApplyStagePreset: PropTypes.func
};

const CloneLimitModeSetting = props => {
    const mode = props.infiniteClones ? 'infinite' : (props.cloneLimit !== 300 ? 'custom' : 'default');

    return (
        <Setting
            active={mode !== 'default'}
            primary={(
                <div className={classNames(styles.label, styles.customStageSize)}>
                    <FormattedMessage
                        defaultMessage="Clone Limit"
                        description="Project setting label for consolidated clone limit control"
                        id="tw.settingsModal.cloneLimit"
                    />
                    <FancyDropdown
                        className={styles.selectControl}
                        value={mode}
                        options={[
                            {
                                value: 'default',
                                label: (
                                    <FormattedMessage
                                        defaultMessage="Default (300)"
                                        description="Clone limit option label"
                                        id="tw.settingsModal.cloneLimitDefault"
                                    />
                                )
                            },
                            {
                                value: 'infinite',
                                label: (
                                    <FormattedMessage
                                        defaultMessage="Unlimited"
                                        description="Clone limit option label"
                                        id="tw.settingsModal.cloneLimitInfinite"
                                    />
                                )
                            },
                            {
                                value: 'custom',
                                label: (
                                    <FormattedMessage
                                        defaultMessage="Custom"
                                        description="Clone limit option label"
                                        id="tw.settingsModal.cloneLimitCustom"
                                    />
                                )
                            }
                        ]}
                        onChange={e => {
                            const nextMode = e.target.value;
                            if (nextMode === 'infinite') {
                                props.onSetInfiniteClones(true);
                                return;
                            }
                            if (nextMode === 'default') {
                                props.onSetInfiniteClones(false);
                                props.onSetCloneLimit(300);
                                return;
                            }
                            props.onSetInfiniteClones(false);
                            if (props.cloneLimit === 300) {
                                props.onSetCloneLimit(1000);
                            }
                        }}
                        ariaLabel="Clone Limit"
                    />
                </div>
            )}
            secondary={mode === 'custom' ? (
                <div className={styles.customStageSize}>
                    <BufferedInput
                        value={props.cloneLimit}
                        onSubmit={props.onSetCloneLimit}
                        className={styles.customStageSizeInput}
                        type="number"
                        min="1"
                        max="20000"
                        step="1"
                    />
                </div>
            ) : null}
            help={(
                <FormattedMessage
                    defaultMessage="Set a custom clone limit from 1 to 20,000 instead of only 300 or infinite."
                    description="Project setting help"
                    id="tw.settingsModal.maxClonesHelp"
                />
            )}
        />
    );
};

CloneLimitModeSetting.propTypes = {
    infiniteClones: PropTypes.bool,
    cloneLimit: PropTypes.number,
    onSetCloneLimit: PropTypes.func,
    onSetInfiniteClones: PropTypes.func
};

const ResetProjectRuntimeSetting = props => (
    <div className={styles.setting}>
        <button
            className={styles.button}
            onClick={props.onResetProjectSettings}
        >
            <FormattedMessage
                defaultMessage="Reset Runtime Settings"
                description="Button label to reset runtime settings"
                id="tw.settingsModal.resetProjectSettings"
            />
        </button>
    </div>
);

ResetProjectRuntimeSetting.propTypes = {
    onResetProjectSettings: PropTypes.func
};

const ProjectSettings = props => (
    <React.Fragment>
        <Header>
            <FormattedMessage
                defaultMessage="Stage"
                description="Settings modal section"
                id="tw.settingsModal.stageSection"
            />
        </Header>
        {!props.isEmbedded && (
            <CustomStageSize
                {...props}
            />
        )}
        {!props.isEmbedded && includesQuery(props.searchQuery, 'stage preset aspect ratio') && (
            <StagePresetSetting
                stageWidth={props.stageWidth}
                stageHeight={props.stageHeight}
                onApplyStagePreset={props.onApplyStagePreset}
            />
        )}

        <Header>
            <FormattedMessage
                defaultMessage="Runtime"
                description="Settings modal section"
                id="tw.settingsModal.runtimeSection"
            />
        </Header>
        {includesQuery(props.searchQuery, 'turbo mode') && (
            <TurboMode
                value={props.turboMode}
                onChange={e => props.onSetTurboMode(e.target.checked)}
            />
        )}
        <CustomFPS
            framerate={props.framerate}
            onChange={props.onFramerateChange}
            onCustomizeFramerate={props.onCustomizeFramerate}
        />
        <WarpTimer
            value={props.warpTimer}
            onChange={props.onWarpTimerChange}
        />

        <Header>
            <FormattedMessage
                defaultMessage="Rendering"
                description="Settings modal section"
                id="tw.settingsModal.renderingSection"
            />
        </Header>
        <HighQualityPen
            value={props.highQualityPen}
            onChange={props.onHighQualityPenChange}
        />
        <StickyCamera
            value={props.stickyCamera}
            onChange={props.onStickyCameraChange}
        />
        <Header>
            <FormattedMessage
                defaultMessage="Remove Limits"
                description="Settings modal section"
                id="tw.settingsModal.removeLimits"
            />
        </Header>
        {includesQuery(props.searchQuery, 'clone limit max clones infinite clones') && (
            <CloneLimitModeSetting
                infiniteClones={props.infiniteClones}
                cloneLimit={props.cloneLimit}
                onSetCloneLimit={props.onSetCloneLimit}
                onSetInfiniteClones={props.onSetInfiniteClones}
            />
        )}
        <RemoveMiscLimits
            value={props.removeLimits}
            onChange={props.onRemoveLimitsChange}
        />
        <Header>
            <FormattedMessage
                defaultMessage="Danger Zone"
                description="Settings modal section"
                id="tw.settingsModal.dangerZone"
            />
        </Header>
        <DisableCompiler
            value={props.disableCompiler}
            onChange={props.onDisableCompilerChange}
        />
        <EnableFencing
            value={props.enableFencing}
            onChange={props.onEnableFencingChange}
        />
        <Interpolation
            value={props.interpolation}
            onChange={props.onInterpolationChange}
        />
        {includesQuery(props.searchQuery, 'reset runtime settings defaults') && (
            <ResetProjectRuntimeSetting
                onResetProjectSettings={props.onResetProjectSettings}
            />
        )}
        {!props.isEmbedded && (
            <StoreProjectOptions
                {...props}
            />
        )}
    </React.Fragment>
);

ProjectSettings.propTypes = {
    cloneLimit: PropTypes.number,
    customStageSizeEnabled: PropTypes.bool,
    disableCompiler: PropTypes.bool,
    enableFencing: PropTypes.bool,
    framerate: PropTypes.number,
    highQualityPen: PropTypes.bool,
    infiniteClones: PropTypes.bool,
    interpolation: PropTypes.bool,
    isEmbedded: PropTypes.bool,
    onApplyStagePreset: PropTypes.func,
    onCustomizeFramerate: PropTypes.func,
    onDisableCompilerChange: PropTypes.func,
    onEnableFencingChange: PropTypes.func,
    onFramerateChange: PropTypes.func,
    onHighQualityPenChange: PropTypes.func,
    onInterpolationChange: PropTypes.func,
    onRemoveLimitsChange: PropTypes.func,
    onResetProjectSettings: PropTypes.func,
    onSetCloneLimit: PropTypes.func,
    onSetInfiniteClones: PropTypes.func,
    onSetTurboMode: PropTypes.func,
    onStageHeightChange: PropTypes.func,
    onStageWidthChange: PropTypes.func,
    onStickyCameraChange: PropTypes.func,
    onStoreProjectOptions: PropTypes.func,
    onWarpTimerChange: PropTypes.func,
    removeLimits: PropTypes.bool,
    searchQuery: PropTypes.string,
    stageHeight: PropTypes.number,
    stageWidth: PropTypes.number,
    stickyCamera: PropTypes.bool,
    turboMode: PropTypes.bool,
    warpTimer: PropTypes.bool
};

export default ProjectSettings;
