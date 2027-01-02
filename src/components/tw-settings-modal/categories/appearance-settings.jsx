import {defineMessages, intlShape} from 'react-intl';
import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
import FancyCheckbox from '../../tw-fancy-checkbox/checkbox.jsx';
import styles from '../settings-modal.css';
import MotionEffect from '../motion-effect.jsx';
import {
    ACCENT_BLUE,
    ACCENT_CUSTOM,
    ACCENT_GRAY,
    ACCENT_GREEN,
    ACCENT_PURPLE,
    ACCENT_RAINBOW,
    ACCENT_RED,
    ACCENT_TRANS,
    STYLE_CLASSIC,
    STYLE_MODERN
} from '../../../lib/themes';
import {getGuiColors, isHexColor} from '../../../lib/themes/accent/custom';
import {Header, includesQuery, SettingBooleanWithHelp, SettingSelect} from '../settings-controls.jsx';

const messages = defineMessages({
    custom: {defaultMessage: 'Custom', id: 'tw.accent.custom'},
    customColor: {defaultMessage: 'Custom accent colour', id: 'tw.settingsModal.customAccentColor'},
    hexColor: {defaultMessage: 'Hex colour', id: 'tw.settingsModal.hexColor'},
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
    motionHeading: {
        defaultMessage: 'Motion',
        description: 'Appearance settings subsection for transitions and hover movement',
        id: 'tw.settingsModal.motionHeading'
    },
    advancedAppearance: {
        defaultMessage: 'Advanced',
        id: 'tw.settingsModal.advancedAppearance'
    },
    modalBlur: {
        defaultMessage: 'Blur Modal Backgrounds',
        description: 'Appearance setting label for modal backdrop blur',
        id: 'tw.settingsModal.modalBlur'
    },
    modalBlurHelp: {
        defaultMessage: 'Adds a soft blur behind popups and dialogs.',
        description: 'Help text for modal backdrop blur setting',
        id: 'tw.settingsModal.modalBlurHelp'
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

const AppearanceSettings = props => {
    const [hexDraft, setHexDraft] = React.useState(null);
    const [preview, setPreview] = React.useState(null);
    const picker = React.useRef(null);
    const showAccent = includesQuery(props.searchQuery, props.intl.formatMessage(messages.accentMode),
        props.intl.formatMessage(messages.customColor), 'accents', 'accent color', 'hex');
    const changeColor = value => {
        if (isHexColor(value) && value.toLowerCase() !== props.theme.customAccent) {
            props.onChangeTheme(props.theme.set('customAccent', value), props.theme);
        }
    };
    const showPicker = showAccent && props.theme.accent === ACCENT_CUSTOM;
    React.useEffect(() => {
        if (!showPicker) {
            setPreview(null);
            return;
        }
        const input = picker.current;
        input.value = props.theme.customAccent;
        const previewColor = () => setPreview(input.value);
        const commit = () => {
            changeColor(input.value);
            setPreview(null);
        };
        input.addEventListener('input', previewColor);
        input.addEventListener('change', commit);
        input.addEventListener('blur', commit);
        return () => {
            input.removeEventListener('input', previewColor);
            input.removeEventListener('change', commit);
            input.removeEventListener('blur', commit);
        };
    }, [showPicker, props.theme, props.onChangeTheme]);
    const advancedTitle = props.intl.formatMessage(messages.advancedAppearance);
    const showForceAccent = includesQuery(props.searchQuery, advancedTitle, props.intl.formatMessage(messages.forceAccentInDarkMode));
    const showBlur = includesQuery(props.searchQuery, advancedTitle, props.intl.formatMessage(messages.modalBlur));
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
                    <option value={STYLE_CLASSIC}>{props.intl.formatMessage(messages.styleClassic)}</option>
                    <option value={STYLE_MODERN}>{props.intl.formatMessage(messages.styleModern)}</option>
                </SettingSelect>
            )}
            {showAccent && (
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
                    <option value={ACCENT_CUSTOM}>{props.intl.formatMessage(messages.custom)}</option>
                </SettingSelect>
            )}
            {showPicker && (
                <div className={styles.setting}>
                    {preview && (
                        <style>{`:root {${Object.entries(getGuiColors(preview, props.forceAccentInDarkMode ? 'light' : props.theme.gui))
                            .map(([key, value]) => `--${key}: ${value} !important;`).join('')}}`}</style>
                    )}
                    <div className={styles.label}>
                        <label htmlFor="settings-custom-accent">{props.intl.formatMessage(messages.customColor)}</label>
                        <div className={classNames(styles.selectControl, styles.accentControl)}>
                            <span
                                className={styles.accentSwatch}
                                style={{backgroundColor: preview || props.theme.customAccent}}
                            >
                                <input
                                    id="settings-custom-accent"
                                    ref={picker}
                                    type="color"
                                    defaultValue={props.theme.customAccent}
                                />
                            </span>
                            <input
                                className={styles.accentHex}
                                type="text"
                                aria-label={props.intl.formatMessage(messages.hexColor)}
                                aria-invalid={hexDraft !== null && !isHexColor(hexDraft)}
                                spellCheck={false}
                                size={8}
                                maxLength={7}
                                value={hexDraft === null ? (preview || props.theme.customAccent) : hexDraft}
                                onChange={e => {
                                    setHexDraft(e.target.value);
                                    changeColor(e.target.value);
                                }}
                                onBlur={() => setHexDraft(null)}
                            />
                        </div>
                    </div>
                </div>
            )}

            {!(props.searchQuery || '').trim() && <Header>{props.intl.formatMessage(messages.motionHeading)}</Header>}
            <MotionEffect {...props} effect="transitions" />
            <MotionEffect {...props} effect="hover" />

            {(showBlur || showForceAccent) && (
                <React.Fragment>
                    <Header>{advancedTitle}</Header>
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
    onChangeTheme: PropTypes.func.isRequired,
    onSetForceAccentInDarkMode: PropTypes.func.isRequired,
    onSetModalBlurEnabled: PropTypes.func.isRequired,
    onResetAppearanceSettings: PropTypes.func.isRequired,
    searchQuery: PropTypes.string,
    theme: PropTypes.object.isRequired
};

export default AppearanceSettings;
