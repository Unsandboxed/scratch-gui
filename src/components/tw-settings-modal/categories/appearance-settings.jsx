import {defineMessages, intlShape} from 'react-intl';
import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
import FancyCheckbox from '../../tw-fancy-checkbox/checkbox.jsx';
import FancyDropdown from '../../tw-fancy-dropdown/fancy-dropdown.jsx';
import helpIcon from '../help-icon.svg';
import styles from '../settings-modal.css';
import {
    ACCENT_BLUE,
    ACCENT_GRAY,
    ACCENT_GREEN,
    ACCENT_PURPLE,
    ACCENT_RAINBOW,
    ACCENT_RED,
    ACCENT_TRANS,
    STYLE_CLASSIC,
    STYLE_MODERN
} from '../../../lib/themes';
const messages = defineMessages({
    help: {
        defaultMessage: 'Click for help',
        description: 'Hover text of help icon in settings',
        id: 'tw.settingsModal.help'
    },
    appearanceHeading: {
        defaultMessage: 'Appearance',
        description: 'Appearance settings section heading',
        id: 'tw.settingsModal.appearanceHeading'
    },
    layoutStyle: {
        defaultMessage: 'Theme',
        description: 'Appearance setting label for style preset',
        id: 'tw.settingsModal.layoutStyle'
    },
    styleClassic: {
        defaultMessage: 'Classic',
        description: 'Appearance style option classic',
        id: 'tw.settingsModal.styleClassic'
    },
    styleModern: {
        defaultMessage: 'Modern (Beta)',
        description: 'Appearance style option modern',
        id: 'tw.settingsModal.styleModern'
    },
    spriteDensity: {
        defaultMessage: 'Sprite Selector Density',
        description: 'Appearance setting label',
        id: 'tw.settingsModal.spriteDensity'
    },
    spriteDensityComfortable: {
        defaultMessage: 'Comfortable',
        description: 'Sprite density option',
        id: 'tw.settingsModal.spriteDensityComfortable'
    },
    spriteDensityCompact: {
        defaultMessage: 'Compact',
        description: 'Sprite density option',
        id: 'tw.settingsModal.spriteDensityCompact'
    },
    spriteDensityUltra: {
        defaultMessage: 'Ultra-compact',
        description: 'Sprite density option',
        id: 'tw.settingsModal.spriteDensityUltra'
    },
    uiScale: {
        defaultMessage: 'Editor UI Scale',
        description: 'Appearance setting label',
        id: 'tw.settingsModal.uiScale'
    },
    accentsHeading: {
        defaultMessage: 'Accents',
        description: 'Appearance settings subsection heading for accent controls',
        id: 'tw.settingsModal.accentsHeading'
    },
    reducedMotion: {
        defaultMessage: 'Motion Preference',
        description: 'Appearance setting label',
        id: 'tw.settingsModal.reducedMotion'
    },
    motionSystem: {
        defaultMessage: 'System',
        description: 'Motion preference option',
        id: 'tw.settingsModal.motionSystem'
    },
    motionFull: {
        defaultMessage: 'Full',
        id: 'tw.settingsModal.motionFull'
    },
    advancedAppearance: {
        defaultMessage: 'Advanced',
        id: 'tw.settingsModal.advancedAppearance'
    },
    motionReduced: {
        defaultMessage: 'Reduced',
        description: 'Motion preference option',
        id: 'tw.settingsModal.motionReduced'
    },
    modalBlur: {
        defaultMessage: 'Blur Modal Backgrounds',
        description: 'Appearance setting label for modal backdrop blur',
        id: 'tw.settingsModal.modalBlur'
    },
    legacyToolbox: {
        defaultMessage: 'Use legacy toolbox',
        description: 'Use the older block palette in the editor',
        id: 'tw.settingsModal.legacyToolbox'
    },
    legacyToolboxHelp: {
        defaultMessage: 'Show the older set of blocks and categories in the palette. Blocks already in your project are not changed.',
        description: 'Explains the legacy toolbox setting',
        id: 'tw.settingsModal.legacyToolboxHelp'
    },
    modalBlurHelp: {
        defaultMessage: 'Adds a soft blur behind popups and dialogs.',
        description: 'Help text for modal backdrop blur setting',
        id: 'tw.settingsModal.modalBlurHelp'
    },
    stageOnLeft: {
        defaultMessage: 'Place Stage on Left Side',
        description: 'Appearance setting for placing stage preview on the left side',
        id: 'tw.settingsModal.stageOnLeft'
    },
    stageOnLeftHelp: {
        defaultMessage: 'Moves the stage and sprite pane to the left side of the editor, similar to Scratch 2 layout.',
        description: 'Help text for placing stage preview on the left side',
        id: 'tw.settingsModal.stageOnLeftHelp'
    },
    accentMode: {
        defaultMessage: 'Accent',
        description: 'Appearance setting label for accent selection',
        id: 'tw.settingsModal.accentMode'
    },
    accentDefault: {
        defaultMessage: 'Default',
        description: 'Name of the default accent, which adapts to match the active style.',
        id: 'tw.accent.gray'
    },
    accentRed: {
        defaultMessage: 'Red',
        description: 'Name of the red color scheme, used by TurboWarp by default.',
        id: 'tw.accent.red'
    },
    accentPurple: {
        defaultMessage: 'Purple',
        description: 'Name of the purple color scheme. Matches modern Scratch.',
        id: 'tw.accent.purple'
    },
    accentBlue: {
        defaultMessage: 'Blue',
        description: 'Name of the blue color scheme. Matches Scratch before the high contrast update.',
        id: 'tw.accent.blue'
    },
    accentGreen: {
        defaultMessage: 'Green',
        description: 'Name of the green color scheme. Matches Scratch Lab.',
        id: 'tw.accent.green'
    },
    accentPride: {
        defaultMessage: 'Pride',
        description: 'Name of the pride color scheme, used by Unsandboxed by default during June.',
        id: 'tw.accent.rainbow'
    },
    accentTrans: {
        defaultMessage: 'Trans',
        description: 'Name of the trans flag-inspired color scheme.',
        id: 'tw.accent.trans'
    },
    forceAccentInDarkMode: {
        defaultMessage: 'Force accent in dark mode',
        description: 'Whether accent colors should still be applied when dark mode is active.',
        id: 'tw.settingsModal.forceAccentInDarkMode'
    },
    resetAppearanceSettings: {
        defaultMessage: 'Reset Appearance Settings',
        description: 'Button label to reset all appearance settings on this page',
        id: 'tw.settingsModal.resetAppearanceSettings'
    }
});

const includesQuery = (query, ...terms) => {
    const normalized = String(query || '').trim().toLowerCase();
    if (!normalized) return true;
    return terms.some(term => String(term || '').toLowerCase().includes(normalized));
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

const SettingSelect = ({id, label, value, onChange, children}) => {
    const options = React.Children.toArray(children)
        .filter(child => child && child.props)
        .map(child => ({
            value: String(child.props.value),
            label: child.props.children,
            disabled: Boolean(child.props.disabled)
        }));

    return (
        <div className={styles.setting}>
            <div className={styles.label}>
                <span id={id}>{label}</span>
                <FancyDropdown
                    className={styles.selectControl}
                    value={String(value)}
                    options={options}
                    onChange={onChange}
                    ariaLabel={typeof label === 'string' ? label : id}
                />
            </div>
        </div>
    );
};

const SettingBooleanWithHelp = ({
    id,
    checked,
    onChange,
    label,
    helpText,
    helpTitle
}) => {
    const [helpVisible, setHelpVisible] = React.useState(false);

    return (
        <div className={classNames(styles.setting, {[styles.active]: checked})}>
            <div className={styles.label}>
                <label htmlFor={id}>
                    <span className={styles.checkboxLabel}>
                        <FancyCheckbox
                            className={styles.checkbox}
                            id={id}
                            checked={checked}
                            onChange={onChange}
                        />
                        {label}
                    </span>
                </label>
                <button
                    type="button"
                    className={styles.helpIcon}
                    title={helpTitle}
                    onClick={() => setHelpVisible(previous => !previous)}
                >
                    <img
                        src={helpIcon}
                        draggable={false}
                    />
                </button>
            </div>
            {helpVisible ? <div className={styles.detail}>{helpText}</div> : null}
        </div>
    );
};

SettingBooleanWithHelp.propTypes = {
    checked: PropTypes.bool.isRequired,
    helpText: PropTypes.node.isRequired,
    helpTitle: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    label: PropTypes.node.isRequired,
    onChange: PropTypes.func.isRequired
};

SettingSelect.propTypes = {
    children: PropTypes.node,
    id: PropTypes.string.isRequired,
    label: PropTypes.node.isRequired,
    onChange: PropTypes.func.isRequired,
    value: PropTypes.string.isRequired
};

const AppearanceSettings = props => {
    const styleOptions = [
        {value: STYLE_CLASSIC, label: props.intl.formatMessage(messages.styleClassic)},
        {value: STYLE_MODERN, label: props.intl.formatMessage(messages.styleModern)}
    ];

    const densityOptions = [
        {value: 'comfortable', label: props.intl.formatMessage(messages.spriteDensityComfortable)},
        {value: 'compact', label: props.intl.formatMessage(messages.spriteDensityCompact)},
        {value: 'ultra', label: props.intl.formatMessage(messages.spriteDensityUltra)}
    ];

    const uiScaleOptions = [
        {value: '0.85', label: '85%'},
        {value: '0.9', label: '90%'},
        {value: '0.95', label: '95%'},
        {value: '1', label: '100%'},
        {value: '1.05', label: '105%'},
        {value: '1.1', label: '110%'},
        {value: '1.15', label: '115%'}
    ];

    const showAccentSection = includesQuery(
        props.searchQuery,
        props.intl.formatMessage(messages.accentsHeading),
        props.intl.formatMessage(messages.accentMode),
        'accent color'
    );
    const advancedTitle = props.intl.formatMessage(messages.advancedAppearance);
    const showForceAccent = includesQuery(props.searchQuery, advancedTitle, props.intl.formatMessage(messages.forceAccentInDarkMode));
    const showBlur = includesQuery(props.searchQuery, advancedTitle, props.intl.formatMessage(messages.modalBlur));
    const legacyToolboxLabel = props.intl.formatMessage(messages.legacyToolbox);
    const showLegacyToolbox = includesQuery(props.searchQuery, advancedTitle, legacyToolboxLabel, 'toolbox xml');
    const onAccentSelectionChange = event => {
        props.onChangeTheme(props.theme.set('accent', event.target.value), props.theme);
    };

    return (
        <React.Fragment>
            <Header>{props.intl.formatMessage(messages.appearanceHeading)}</Header>

            {includesQuery(props.searchQuery, props.intl.formatMessage(messages.layoutStyle), 'theme style') && (
                <SettingSelect
                    id="settings-layout-style"
                    label={props.intl.formatMessage(messages.layoutStyle)}
                    value={props.theme.style}
                    onChange={e => props.onChangeTheme(props.theme.set('style', e.target.value))}
                >
                    {styleOptions.map(option => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                </SettingSelect>
            )}

            {includesQuery(props.searchQuery, props.intl.formatMessage(messages.spriteDensity), 'density sprite list') && (
                <SettingSelect
                    id="settings-sprite-density"
                    label={props.intl.formatMessage(messages.spriteDensity)}
                    value={props.spriteSelectorDensity}
                    onChange={e => props.onSetSpriteSelectorDensity(e.target.value)}
                >
                    {densityOptions.map(option => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                </SettingSelect>
            )}

            {includesQuery(props.searchQuery, props.intl.formatMessage(messages.uiScale), 'zoom scale size') && (
                <SettingSelect
                    id="settings-ui-scale"
                    label={props.intl.formatMessage(messages.uiScale)}
                    value={String(props.uiScale)}
                    onChange={e => props.onSetUiScale(Number(e.target.value))}
                >
                    {uiScaleOptions.map(option => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                </SettingSelect>
            )}

            {showAccentSection && (
                <React.Fragment>
                    <Header>{props.intl.formatMessage(messages.accentsHeading)}</Header>

                    <SettingSelect
                        id="settings-accent-mode"
                        label={props.intl.formatMessage(messages.accentMode)}
                        value={props.theme.accent}
                        onChange={onAccentSelectionChange}
                    >
                        <option value={ACCENT_GRAY}>{props.intl.formatMessage(messages.accentDefault)}</option>
                        <option value={ACCENT_RED}>{props.intl.formatMessage(messages.accentRed)}</option>
                        <option value={ACCENT_PURPLE}>{props.intl.formatMessage(messages.accentPurple)}</option>
                        <option value={ACCENT_BLUE}>{props.intl.formatMessage(messages.accentBlue)}</option>
                        <option value={ACCENT_GREEN}>{props.intl.formatMessage(messages.accentGreen)}</option>
                        <option value={ACCENT_RAINBOW}>{props.intl.formatMessage(messages.accentPride)}</option>
                        <option value={ACCENT_TRANS}>{props.intl.formatMessage(messages.accentTrans)}</option>
                    </SettingSelect>

                </React.Fragment>
            )}

            {includesQuery(props.searchQuery, props.intl.formatMessage(messages.reducedMotion), 'animation motion') && (
                <SettingSelect
                    id="settings-motion-preference"
                    label={props.intl.formatMessage(messages.reducedMotion)}
                    value={props.motionPreference}
                    onChange={e => props.onSetMotionPreference(e.target.value)}
                >
                    <option value="system">{props.intl.formatMessage(messages.motionSystem)}</option>
                    <option value="full">{props.intl.formatMessage(messages.motionFull)}</option>
                    <option value="reduced">{props.intl.formatMessage(messages.motionReduced)}</option>
                </SettingSelect>
            )}

            {includesQuery(
                props.searchQuery,
                props.intl.formatMessage(messages.stageOnLeft),
                'stage left side layout scratch 2'
            ) && (
                <SettingBooleanWithHelp
                    id="settings-stage-on-left"
                    checked={props.stageOnLeft}
                    onChange={e => props.onSetStageOnLeft(e.target.checked)}
                    label={props.intl.formatMessage(messages.stageOnLeft)}
                    helpText={props.intl.formatMessage(messages.stageOnLeftHelp)}
                    helpTitle={props.intl.formatMessage(messages.help)}
                />
            )}

            {(showBlur || showForceAccent || showLegacyToolbox) && (
                <React.Fragment>
                    <Header>{advancedTitle}</Header>
                    {showLegacyToolbox && (
                        <SettingBooleanWithHelp
                            id="settings-legacy-toolbox"
                            checked={props.legacyToolbox}
                            onChange={e => props.onSetLegacyToolbox(e.target.checked)}
                            label={legacyToolboxLabel}
                            helpText={props.intl.formatMessage(messages.legacyToolboxHelp)}
                            helpTitle={props.intl.formatMessage(messages.help)}
                        />
                    )}
                    {showForceAccent && (
                        <div className={classNames(styles.setting, {[styles.active]: props.forceAccentInDarkMode})}>
                            <label className={styles.label} htmlFor="settings-force-accent-dark-mode">
                                <span className={styles.checkboxLabel}>
                                    <FancyCheckbox
                                        className={styles.checkbox}
                                        id="settings-force-accent-dark-mode"
                                        checked={props.forceAccentInDarkMode}
                                        onChange={e => props.onSetForceAccentInDarkMode(e.target.checked, props.theme)}
                                    />
                                    {props.intl.formatMessage(messages.forceAccentInDarkMode)}
                                </span>
                            </label>
                        </div>
                    )}
                    {showBlur && (
                        <SettingBooleanWithHelp
                            id="settings-modal-blur"
                            checked={props.modalBlurEnabled}
                            onChange={e => props.onSetModalBlurEnabled(e.target.checked)}
                            label={props.intl.formatMessage(messages.modalBlur)}
                            helpText={props.intl.formatMessage(messages.modalBlurHelp)}
                            helpTitle={props.intl.formatMessage(messages.help)}
                        />
                    )}
                </React.Fragment>
            )}
            {includesQuery(props.searchQuery, props.intl.formatMessage(messages.resetAppearanceSettings)) && (
                <div className={styles.setting}>
                    <button
                        type="button"
                        className={styles.button}
                        onClick={() => props.onResetAppearanceSettings(props.theme)}
                    >
                        {props.intl.formatMessage(messages.resetAppearanceSettings)}
                    </button>
                </div>
            )}
        </React.Fragment>
    );
};

AppearanceSettings.propTypes = {
    intl: intlShape,
    forceAccentInDarkMode: PropTypes.bool.isRequired,
    modalBlurEnabled: PropTypes.bool.isRequired,
    legacyToolbox: PropTypes.bool.isRequired,
    onSetLegacyToolbox: PropTypes.func.isRequired,
    motionPreference: PropTypes.oneOf(['system', 'full', 'reduced']).isRequired,
    onChangeTheme: PropTypes.func.isRequired,
    onSetForceAccentInDarkMode: PropTypes.func.isRequired,
    onSetModalBlurEnabled: PropTypes.func.isRequired,
    onSetMotionPreference: PropTypes.func.isRequired,
    onResetAppearanceSettings: PropTypes.func.isRequired,
    onSetStageOnLeft: PropTypes.func.isRequired,
    onSetSpriteSelectorDensity: PropTypes.func.isRequired,
    onSetUiScale: PropTypes.func.isRequired,
    searchQuery: PropTypes.string,
    spriteSelectorDensity: PropTypes.oneOf(['comfortable', 'compact', 'ultra']).isRequired,
    stageOnLeft: PropTypes.bool.isRequired,
    theme: PropTypes.object.isRequired,
    uiScale: PropTypes.number.isRequired
};

export default AppearanceSettings;
