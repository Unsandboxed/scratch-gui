import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
import {FormattedMessage, defineMessages} from 'react-intl';
import {connect} from 'react-redux';

import check from './check.svg';
import dropdownCaret from './dropdown-caret.svg';
import {MenuItem, Submenu} from '../menu/menu.jsx';
import {
    ACCENT_GRAY,
    ACCENT_GREEN,
    ACCENT_BLUE,
    ACCENT_CUSTOM,
    ACCENT_MAP,
    ACCENT_PURPLE,
    ACCENT_RED,
    ACCENT_RAINBOW,
    ACCENT_TRANS,
    STYLE_CLASSIC,
    STYLE_DEFAULT_GUI_COLORS,
    Theme
} from '../../lib/themes/index.js';
import {openAccentMenu, accentMenuOpen, closeSettingsMenu} from '../../reducers/menus.js';
import {setTheme} from '../../reducers/theme.js';
import {persistTheme} from '../../lib/themes/themePersistance.js';
import styles from './settings-menu.css';

import rainbowIcon from './tw-accent-rainbow.svg';

const options = defineMessages({
    [ACCENT_CUSTOM]: {defaultMessage: 'Custom', id: 'tw.accent.custom'},
    [ACCENT_GRAY]: {
        defaultMessage: 'Default',
        description: 'Name of the default accent, which adapts to match the active style.',
        id: 'tw.accent.gray'
    },
    [ACCENT_RED]: {
        defaultMessage: 'Red',
        description: 'Name of the red color scheme, used by TurboWarp by default.',
        id: 'tw.accent.red'
    },
    [ACCENT_PURPLE]: {
        defaultMessage: 'Purple',
        description: 'Name of the purple color scheme. Matches modern Scratch.',
        id: 'tw.accent.purple'
    },
    [ACCENT_BLUE]: {
        defaultMessage: 'Blue',
        description: 'Name of the blue color scheme. Matches Scratch before the high contrast update.',
        id: 'tw.accent.blue'
    },
    [ACCENT_GREEN]: {
        defaultMessage: 'Green',
        description: 'Name of the green color scheme. Matches Scratch Lab.',
        id: 'tw.accent.green'
    },
    [ACCENT_RAINBOW]: {
        defaultMessage: 'Pride',
        description: 'Name of the pride color scheme, used by Unsandboxed by default during June.',
        id: 'tw.accent.rainbow'
    },
    [ACCENT_TRANS]: {
        defaultMessage: 'Trans',
        description: 'Name of the trans flag-inspired color scheme.',
        id: 'tw.accent.trans'
    }
});

const ACCENT_OPTION_IDS = [
    ACCENT_GRAY,
    ACCENT_RED,
    ACCENT_PURPLE,
    ACCENT_BLUE,
    ACCENT_GREEN,
    ACCENT_RAINBOW,
    ACCENT_TRANS,
    ACCENT_CUSTOM
];

const icons = {
    [ACCENT_RAINBOW]: rainbowIcon
};

const getSwatchColors = (id, theme) => {
    if (id === ACCENT_CUSTOM) return {backgroundColor: theme.customAccent};
    if (id === ACCENT_GRAY && theme && theme.style !== STYLE_CLASSIC) {
        const styleColors = STYLE_DEFAULT_GUI_COLORS[theme.style];
        if (styleColors && styleColors['looks-secondary']) {
            return {backgroundColor: styleColors['looks-secondary'], backgroundImage: 'none'};
        }
    }
    return {
        // menu-bar-background is var(...), don't want to evaluate with the current values
        backgroundColor: ACCENT_MAP[id].guiColors['looks-secondary'],
        backgroundImage: ACCENT_MAP[id].guiColors['menu-bar-background-image']
    };
};

const ColorIcon = props => (
    icons[props.id] ? (
        <img
            className={styles.accentIconOuter}
            src={icons[props.id]}
            draggable={false}
            // Image is decorative
            alt=""
        />
    ) : (
        <div
            className={styles.accentIconOuter}
            style={getSwatchColors(props.id, props.theme)}
        />
    )
);

ColorIcon.propTypes = {
    id: PropTypes.string,
    theme: PropTypes.instanceOf(Theme)
};

const AccentMenuItem = props => (
    <MenuItem onClick={props.onClick}>
        <div className={styles.option}>
            <img
                className={classNames(styles.check, {[styles.selected]: props.isSelected})}
                width={15}
                height={12}
                src={check}
                draggable={false}
            />
            <ColorIcon id={props.id} theme={props.theme} />
            <FormattedMessage {...options[props.id]} />
        </div>
    </MenuItem>
);

AccentMenuItem.propTypes = {
    id: PropTypes.string,
    isSelected: PropTypes.bool,
    onClick: PropTypes.func,
    theme: PropTypes.instanceOf(Theme)
};

const AccentThemeMenu = ({
    isOpen,
    isRtl,
    onChangeTheme,
    onOpen,
    theme
}) => {
    return (
        <MenuItem expanded={isOpen}>
            <div
                className={styles.option}
                onClick={onOpen}
            >
                <ColorIcon id={theme.accent} theme={theme} />
                <span className={styles.submenuLabel}>
                    <FormattedMessage
                        defaultMessage="Accent"
                        description="Label for menu to choose accent color (eg. TurboWarp's red, Scratch's purple)"
                        id="tw.menuBar.accent"
                    />
                </span>
                <img
                    className={styles.expandCaret}
                    src={dropdownCaret}
                    draggable={false}
                />
            </div>
            <Submenu place={isRtl ? 'left' : 'right'}>
                {ACCENT_OPTION_IDS.filter(item => Boolean(ACCENT_MAP[item])).map(item => (
                    <AccentMenuItem
                        key={item}
                        id={item}
                        isSelected={theme.accent === item}
                        // eslint-disable-next-line react/jsx-no-bind
                        onClick={() => onChangeTheme(theme.set('accent', item))}
                        theme={theme}
                    />
                ))}
            </Submenu>
        </MenuItem>
    );
};

AccentThemeMenu.propTypes = {
    isOpen: PropTypes.bool,
    isRtl: PropTypes.bool,
    onChangeTheme: PropTypes.func,
    onOpen: PropTypes.func,
    theme: PropTypes.instanceOf(Theme)
};

const mapStateToProps = state => ({
    isOpen: accentMenuOpen(state),
    isRtl: state.locales.isRtl,
    theme: state.scratchGui.theme.theme
});

const mapDispatchToProps = dispatch => ({
    onChangeTheme: theme => {
        dispatch(setTheme(theme));
        dispatch(closeSettingsMenu());
        persistTheme(theme);
    },
    onOpen: () => dispatch(openAccentMenu())
});

export default connect(
    mapStateToProps,
    mapDispatchToProps
)(AccentThemeMenu);
