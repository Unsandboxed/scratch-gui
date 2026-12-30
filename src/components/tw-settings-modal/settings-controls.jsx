import {defineMessages, intlShape, injectIntl} from 'react-intl';
import PropTypes from 'prop-types';
import React from 'react';
import classNames from 'classnames';
import bindAll from 'lodash.bindall';
import FancyCheckbox from '../tw-fancy-checkbox/checkbox.jsx';
import FancyDropdown from '../tw-fancy-dropdown/fancy-dropdown.jsx';
import helpIcon from './help-icon.svg';
import styles from './settings-modal.css';

const messages = defineMessages({
    help: {
        defaultMessage: 'Click for help',
        description: 'Hover text of help icon in settings',
        id: 'tw.settingsModal.help'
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

SettingSelect.propTypes = {
    children: PropTypes.node,
    id: PropTypes.string.isRequired,
    label: PropTypes.node.isRequired,
    onChange: PropTypes.func.isRequired,
    value: PropTypes.string.isRequired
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
                            title={this.props.intl.formatMessage(messages.help)}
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
    secondary: PropTypes.node
};

const Setting = injectIntl(UnwrappedSetting);

export {Header, includesQuery, Setting, SettingBooleanWithHelp, SettingSelect};
