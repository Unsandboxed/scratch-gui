import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {defineMessages, intlShape} from 'react-intl';
import FancyCheckbox from '../tw-fancy-checkbox/checkbox.jsx';
import styles from './settings-modal.css';

const labels = defineMessages({
    transitions: {id: 'tw.settingsModal.interfaceTransitions', defaultMessage: 'Interface transitions'},
    hover: {id: 'tw.settingsModal.hoverMovement', defaultMessage: 'Hover movement'},
    toolbox: {id: 'tw.settingsModal.toolboxAnimation', defaultMessage: 'Toolbox animations'},
    wrap: {id: 'tw.settingsModal.cBlockStretch', defaultMessage: 'Animate C-block wrapping'},
    slide: {id: 'tw.settingsModal.stackSlide', defaultMessage: 'Slide stacks on insertion'}
});

const MotionEffect = ({effect, motionEffects, onSetMotionEffect, intl, searchQuery}) => {
    const label = intl.formatMessage(labels[effect]);
    if (!`${label} animation motion`.toLowerCase().includes((searchQuery || '').trim().toLowerCase())) return null;
    const id = `settings-motion-${effect}`;
    const checked = motionEffects[effect];
    return (
        <div className={classNames(styles.setting, {[styles.active]: checked})}>
            <label className={styles.label} htmlFor={id}>
                <span className={styles.checkboxLabel}>
                    <FancyCheckbox
                        id={id}
                        className={styles.checkbox}
                        checked={checked}
                        onChange={e => onSetMotionEffect(effect, e.target.checked)}
                    />
                    {label}
                </span>
            </label>
        </div>
    );
};

MotionEffect.propTypes = {
    effect: PropTypes.oneOf(Object.keys(labels)).isRequired,
    intl: intlShape.isRequired,
    motionEffects: PropTypes.objectOf(PropTypes.bool).isRequired,
    onSetMotionEffect: PropTypes.func.isRequired,
    searchQuery: PropTypes.string
};

export default MotionEffect;
