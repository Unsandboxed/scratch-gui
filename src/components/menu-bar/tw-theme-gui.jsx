import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
import {FormattedMessage, defineMessages} from 'react-intl';
import {connect} from 'react-redux';

import check from './check.svg';
import dropdownCaret from './dropdown-caret.svg';
import {MenuItem, Submenu} from '../menu/menu.jsx';
import {
    GUI_DARK,
    GUI_LIGHT,
    STYLE_CLASSIC,
    STYLE_MODERN,
    STYLE_MAP,
    Theme
} from '../../lib/themes/index.js';
import {closeSettingsMenu, openThemeMenu, themeMenuOpen} from '../../reducers/menus.js';
import {setTheme} from '../../reducers/theme.js';
import {persistTheme} from '../../lib/themes/themePersistance.js';
import lightModeIcon from './tw-sun.svg';
import darkModeIcon from './tw-moon.svg';
import styles from './settings-menu.css';

const PRESET_CLASSIC = STYLE_CLASSIC;
const PRESET_MODERN = STYLE_MODERN;

const PRESETS = [
    PRESET_CLASSIC,
    PRESET_MODERN
];

const displayNameFromId = id => String(id || '')
    .split('-')
    .filter(Boolean)
    .map(part => part[0].toUpperCase() + part.slice(1))
    .join(' ');

const options = defineMessages({
    [PRESET_CLASSIC]: {
        defaultMessage: 'Classic',
        description: 'Theme preset option for classic style.',
        id: 'tw.themePreset.classic'
    },
    [PRESET_MODERN]: {
        defaultMessage: 'Modern (Beta)',
        description: 'Theme preset option for modern style.',
        id: 'tw.themePreset.modern'
    }
});

const getCurrentPreset = theme => theme.style || PRESET_CLASSIC;

const ThemeMenuItem = ({id, isSelected, onClick}) => (
    <MenuItem onClick={onClick}>
        <div className={styles.option}>
            <img
                className={classNames(styles.check, {[styles.selected]: isSelected})}
                width={15}
                height={12}
                src={check}
                draggable={false}
            />
            {options[id] ? (
                <FormattedMessage {...options[id]} />
            ) : (
                <span>{displayNameFromId(id)}</span>
            )}
        </div>
    </MenuItem>
);

ThemeMenuItem.propTypes = {
    id: PropTypes.string,
    isSelected: PropTypes.bool,
    onClick: PropTypes.func
};

const GuiThemeMenu = ({
    isOpen,
    isRtl,
    onChangeTheme,
    onOpen,
    theme,
    uiPreferencesRevision
}) => {
    const currentPreset = getCurrentPreset(theme);
    void uiPreferencesRevision;

    return (
        <React.Fragment>
            <MenuItem>
                <div
                    className={styles.option}
                    // eslint-disable-next-line react/jsx-no-bind
                    onClick={() => onChangeTheme(theme.set('gui', theme.gui === GUI_DARK ? GUI_LIGHT : GUI_DARK))}
                >
                    <img
                        src={theme.gui === GUI_DARK ? lightModeIcon : darkModeIcon}
                        draggable={false}
                        width={24}
                        height={24}
                    />
                    <span className={styles.submenuLabel}>
                        {theme.gui === GUI_DARK ? (
                            <FormattedMessage
                                defaultMessage="Switch To Light Mode"
                                description="Menu item to change color scheme to light (it is currently dark)"
                                id="tw.darkMode"
                            />
                        ) : (
                            <FormattedMessage
                                defaultMessage="Switch To Dark Mode"
                                description="Menu item to change color scheme to dark (it is currently light)"
                                id="tw.lightMode"
                            />
                        )}
                    </span>
                </div>
            </MenuItem>
            <MenuItem expanded={isOpen}>
                <div
                    className={styles.option}
                    onClick={onOpen}
                >
                    <span className={styles.submenuLabel}>
                        <FormattedMessage
                            defaultMessage="Theme"
                            description="Label for menu to choose visual preset."
                            id="tw.menuBar.theme"
                        />
                    </span>
                    <img
                        className={styles.expandCaret}
                        src={dropdownCaret}
                        draggable={false}
                    />
                </div>
                <Submenu place={isRtl ? 'left' : 'right'}>
                    {PRESETS.filter(id => Boolean(STYLE_MAP[id])).map(id => (
                        <ThemeMenuItem
                            key={id}
                            id={id}
                            isSelected={currentPreset === id}
                            // eslint-disable-next-line react/jsx-no-bind
                            onClick={() => onChangeTheme(theme.set('style', id))}
                        />
                    ))}
                </Submenu>
            </MenuItem>
        </React.Fragment>
    );
};

GuiThemeMenu.propTypes = {
    isOpen: PropTypes.bool,
    isRtl: PropTypes.bool,
    onChangeTheme: PropTypes.func,
    onOpen: PropTypes.func,
    theme: PropTypes.instanceOf(Theme)
};

const mapStateToProps = state => ({
    isOpen: themeMenuOpen(state),
    isRtl: state.locales.isRtl,
    theme: state.scratchGui.theme.theme
});

const mapDispatchToProps = dispatch => ({
    onChangeTheme: theme => {
        dispatch(setTheme(theme));
        dispatch(closeSettingsMenu());
        persistTheme(theme);
    },
    onOpen: () => dispatch(openThemeMenu())
});

export default connect(
    mapStateToProps,
    mapDispatchToProps
)(GuiThemeMenu);
