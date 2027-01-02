import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';

import greenFlagIcon from './icon--green-flag.svg';
import orangeFlagIcon from './icon--orange-flag.svg';
import styles from './green-flag.css';

const GreenFlagComponent = function (props) {
    const {
        active,
        className,
        onClick,
        title,
        turboMode,
        ...componentProps
    } = props;
    return (
        <button
            type="button"
            className={classNames(
                className,
                styles.greenFlag,
                {
                    [styles.isActive]: active,
                    [styles.turbo]: turboMode
                }
            )}
            title={title}
            onClick={onClick}
            // tw: also fire click when opening context menu (right click on all systems and alt+click on chromebooks)
            onContextMenu={onClick}
            {...componentProps}
        >
            <img
                className={styles.greenFlagIcon}
                draggable={false}
                src={turboMode ? orangeFlagIcon : greenFlagIcon}
            />
        </button>
    );
};

GreenFlagComponent.propTypes = {
    active: PropTypes.bool,
    className: PropTypes.string,
    onClick: PropTypes.func.isRequired,
    title: PropTypes.string,
    turboMode: PropTypes.bool.isRequired
};

GreenFlagComponent.defaultProps = {
    active: false,
    title: 'Go',
    turboMode: false
};

export default GreenFlagComponent;
