import {defineMessages, intlShape} from 'react-intl';
import PropTypes from 'prop-types';
import React from 'react';
import styles from '../settings-modal.css';
import {Header, includesQuery, SettingBooleanWithHelp, SettingSelect} from '../settings-controls.jsx';

const messages = defineMessages({
    help: {
        defaultMessage: 'Click for help',
        description: 'Hover text of help icon in settings',
        id: 'tw.settingsModal.help'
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
    layoutHeading: {defaultMessage: 'Editor layout', id: 'tw.settingsModal.layoutHeading'},
    resetLayout: {defaultMessage: 'Reset Layout Settings', id: 'tw.settingsModal.resetLayout'},
    stageOnLeft: {
        defaultMessage: 'Place Stage on Left Side',
        description: 'Appearance setting for placing stage preview on the left side',
        id: 'tw.settingsModal.stageOnLeft'
    },
    stageOnLeftHelp: {
        defaultMessage: 'Moves the stage and sprite pane to the left side of the editor, similar to Scratch 2 layout.',
        description: 'Help text for placing stage preview on the left side',
        id: 'tw.settingsModal.stageOnLeftHelp'
    }
});

const LayoutSettings = props => {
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

    return (
        <React.Fragment>
            <Header>{props.intl.formatMessage(messages.layoutHeading)}</Header>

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

            {includesQuery(props.searchQuery, props.intl.formatMessage(messages.stageOnLeft), 'stage left side layout scratch 2') && (
                <SettingBooleanWithHelp
                    id="settings-stage-on-left"
                    checked={props.stageOnLeft}
                    onChange={e => props.onSetStageOnLeft(e.target.checked)}
                    label={props.intl.formatMessage(messages.stageOnLeft)}
                    helpText={props.intl.formatMessage(messages.stageOnLeftHelp)}
                    helpTitle={props.intl.formatMessage(messages.help)}
                />
            )}
            {includesQuery(props.searchQuery, props.intl.formatMessage(messages.resetLayout)) && (
                <div className={styles.setting}>
                    <button type="button" className={styles.button} onClick={props.onResetLayoutSettings}>
                        {props.intl.formatMessage(messages.resetLayout)}
                    </button>
                </div>
            )}
        </React.Fragment>
    );
};

LayoutSettings.propTypes = {
    intl: intlShape,
    onResetLayoutSettings: PropTypes.func.isRequired,
    onSetStageOnLeft: PropTypes.func.isRequired,
    onSetSpriteSelectorDensity: PropTypes.func.isRequired,
    onSetUiScale: PropTypes.func.isRequired,
    searchQuery: PropTypes.string,
    spriteSelectorDensity: PropTypes.oneOf(['comfortable', 'compact', 'ultra']).isRequired,
    stageOnLeft: PropTypes.bool.isRequired,
    uiScale: PropTypes.number.isRequired
};

export default LayoutSettings;
