import React from 'react';
import PropTypes from 'prop-types';
import VM from 'scratch-vm';
import ScalarMonitorValue from '../../containers/scalar-monitor-value.jsx';
import styles from './monitor.css';

const LargeMonitor = ({categoryColor, id, vm, editing, onEditDone}) => (
    <div className={styles.largeMonitor}>
        <ScalarMonitorValue
            editing={editing}
            onEditDone={onEditDone}
            className={styles.largeValue}
            id={id}
            style={{
                background: categoryColor.background,
                color: categoryColor.text
            }}
            vm={vm}
        />
    </div>
);

LargeMonitor.propTypes = {
    editing: PropTypes.bool,
    onEditDone: PropTypes.func,
    categoryColor: PropTypes.shape({
        background: PropTypes.string.isRequired,
        text: PropTypes.string.isRequired
    }).isRequired,
    id: PropTypes.string.isRequired,
    vm: PropTypes.instanceOf(VM).isRequired
};

export default LargeMonitor;
