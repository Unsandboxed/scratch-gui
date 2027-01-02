import {defineMessages, intlShape} from 'react-intl';
import PropTypes from 'prop-types';
import React from 'react';
import classNames from 'classnames';
import FancyCheckbox from '../../tw-fancy-checkbox/checkbox.jsx';
import FancyDropdown from '../../tw-fancy-dropdown/fancy-dropdown.jsx';
import styles from '../settings-modal.css';
import MotionEffect from '../motion-effect.jsx';
import {Header, includesQuery, Setting} from '../settings-controls.jsx';

const messages = defineMessages({
    editorSounds: {
        defaultMessage: 'Editor sound effects',
        id: 'tw.settingsModal.editorSounds'
    },
    editorSoundsHelp: {
        defaultMessage: 'Play sounds when picking up, positioning, connecting, dropping or deleting blocks.',
        id: 'tw.settingsModal.editorSoundsHelp'
    },
    draggingHeading: {
        defaultMessage: 'Dragging & Snapping',
        description: 'Workspace settings for moving and dropping blocks',
        id: 'tw.settingsModal.draggingHeading'
    },
    blockAppearanceHeading: {
        defaultMessage: 'Block Appearance',
        description: 'Workspace settings for the appearance of blocks',
        id: 'tw.settingsModal.blockAppearanceHeading'
    },
    featureJoinedStackCorners: {
        defaultMessage: 'Joined Stack Corners',
        description: 'Blocks setting label',
        id: 'tw.settingsModal.featureJoinedStackCorners'
    },
    prependExtender: {
        defaultMessage: 'Show Extend Arrows at the Front',
        description: 'Blocks setting for the placement of extend arrows',
        id: 'tw.settingsModal.prependExtender'
    },
    jellyBlocks: {
        defaultMessage: 'Jelly Blocks',
        description: 'Workspace setting for a wobble effect when dragging blocks',
        id: 'tw.settingsModal.jellyBlocks'
    },
    jellyBlocksHelp: {
        defaultMessage: 'Grab a block and the rest of the stack trails behind, then springs back when you stop or let go.',
        description: 'Help text for jelly blocks',
        id: 'tw.settingsModal.jellyBlocksHelp'
    },
    jellyOff: {
        defaultMessage: 'Off',
        description: 'Disable jelly block motion',
        id: 'tw.settingsModal.jellyOff'
    },
    jellySubtle: {
        defaultMessage: 'Subtle',
        description: 'Gentle jelly block motion',
        id: 'tw.settingsModal.jellySubtle'
    },
    jellyViolence: {
        defaultMessage: 'VIOLENCE!!!',
        description: 'Playful name for the strongest jelly block motion',
        id: 'tw.settingsModal.jellyViolence'
    },
    prependExtenderHelp: {
        defaultMessage: 'Moves the arrows before the inputs on extendable blocks. Branch controls stay in place.',
        description: 'Help text for extend button placement',
        id: 'tw.settingsModal.prependExtenderHelp'
    },
    featureJoinedStackCornersHelp: {
        defaultMessage: 'Uses connected stack corner styling for a more unified block stack appearance.',
        description: 'Help text for joined stack corners setting',
        id: 'tw.settingsModal.featureJoinedStackCornersHelp'
    },
    extensionBlockIcons: {
        defaultMessage: 'Show Extension Block Icons',
        description: 'Blocks setting label to show extension block icon URIs',
        id: 'tw.settingsModal.extensionBlockIcons'
    },
    extensionBlockIconsHelp: {
        defaultMessage: 'Shows icons on extension blocks in the toolbox and workspace.',
        description: 'Help text for extension block icon visibility setting',
        id: 'tw.settingsModal.extensionBlockIconsHelp'
    },
    snapStrength: {
        defaultMessage: 'Snap Strength',
        description: 'Workspace setting label for block snapping sensitivity',
        id: 'tw.settingsModal.snapStrength'
    },
    snapStrengthHelp: {
        defaultMessage: 'Controls how strongly nearby blocks attract while dragging.',
        description: 'Help text for snap strength setting',
        id: 'tw.settingsModal.snapStrengthHelp'
    },
    snapStrengthSoft: {
        defaultMessage: 'Soft',
        description: 'Workspace setting option for lower snap radius',
        id: 'tw.settingsModal.snapStrengthSoft'
    },
    snapStrengthNormal: {
        defaultMessage: 'Normal',
        description: 'Workspace setting option for default snap radius',
        id: 'tw.settingsModal.snapStrengthNormal'
    },
    snapStrengthStrong: {
        defaultMessage: 'Strong',
        description: 'Workspace setting option for higher snap radius',
        id: 'tw.settingsModal.snapStrengthStrong'
    },
    confirmLargeStackDelete: {
        defaultMessage: 'Confirm Before Deleting Large Stacks',
        description: 'Workspace setting label to guard large stack delete operations',
        id: 'tw.settingsModal.confirmLargeStackDelete'
    },
    confirmLargeStackDeleteHelp: {
        defaultMessage: 'Shows a confirmation prompt when deleting large stacks by drag-to-delete.',
        description: 'Help text for confirming large stack deletes',
        id: 'tw.settingsModal.confirmLargeStackDeleteHelp'
    },
    resetBlocks: {defaultMessage: 'Reset Blocks Settings', id: 'tw.settingsModal.resetBlocks'}
});

const BlocksSettings = props => {
    return (
        <React.Fragment>
            <Header>{props.intl.formatMessage(messages.draggingHeading)}</Header>
            <MotionEffect {...props} effect="wrap" />
            <MotionEffect {...props} effect="slide" />
            {includesQuery(props.searchQuery, props.intl.formatMessage(messages.editorSounds), 'audio feedback') && (
                <Setting
                    active={props.blocklyFeatureFlags.editorSounds}
                    help={props.intl.formatMessage(messages.editorSoundsHelp)}
                    primary={(
                        <label className={styles.label} htmlFor="settings-editorSounds">
                            <span className={styles.checkboxLabel}>
                                <FancyCheckbox
                                    className={styles.checkbox}
                                    id="settings-editorSounds"
                                    checked={props.blocklyFeatureFlags.editorSounds}
                                    onChange={e => props.onSetBlocklyFeatureFlag('editorSounds', e.target.checked)}
                                />
                                {props.intl.formatMessage(messages.editorSounds)}
                            </span>
                        </label>
                    )}
                />
            )}

            {includesQuery(props.searchQuery, props.intl.formatMessage(messages.snapStrength), 'snap strength connect radius block') && (
                <Setting
                    active={props.snapStrength !== 'normal'}
                    help={props.intl.formatMessage(messages.snapStrengthHelp)}
                    inlineSecondary
                    primary={props.intl.formatMessage(messages.snapStrength)}
                    secondary={(
                        <FancyDropdown
                            className={styles.selectControl}
                            value={props.snapStrength}
                            options={[
                                {value: 'soft', label: props.intl.formatMessage(messages.snapStrengthSoft)},
                                {value: 'normal', label: props.intl.formatMessage(messages.snapStrengthNormal)},
                                {value: 'strong', label: props.intl.formatMessage(messages.snapStrengthStrong)}
                            ]}
                            onChange={e => props.onSetSnapStrength(e.target.value)}
                            ariaLabel={props.intl.formatMessage(messages.snapStrength)}
                        />
                    )}
                />
            )}

            {includesQuery(
                props.searchQuery,
                props.intl.formatMessage(messages.jellyBlocks),
                'wobble drag animation physics motion'
            ) && (
                <Setting
                    active={props.blocklyFeatureFlags.jellyBlocksMode !== 'off'}
                    help={props.intl.formatMessage(messages.jellyBlocksHelp)}
                    inlineSecondary
                    primary={props.intl.formatMessage(messages.jellyBlocks)}
                    secondary={(
                        <FancyDropdown
                            className={styles.selectControl}
                            value={props.blocklyFeatureFlags.jellyBlocksMode}
                            options={[
                                {value: 'off', label: props.intl.formatMessage(messages.jellyOff)},
                                {value: 'subtle', label: props.intl.formatMessage(messages.jellySubtle)},
                                {value: 'violence', label: props.intl.formatMessage(messages.jellyViolence)}
                            ]}
                            onChange={e => props.onSetBlocklyFeatureFlag('jellyBlocksMode', e.target.value)}
                            ariaLabel={props.intl.formatMessage(messages.jellyBlocks)}
                        />
                    )}
                />
            )}

            {includesQuery(
                props.searchQuery,
                props.intl.formatMessage(messages.confirmLargeStackDelete),
                'confirm delete large stack blocks'
            ) && (
                <Setting
                    active={props.confirmLargeStackDelete}
                    help={props.intl.formatMessage(messages.confirmLargeStackDeleteHelp)}
                    primary={(
                        <label className={styles.label} htmlFor="settings-confirmLargeStackDelete">
                            <span className={styles.checkboxLabel}>
                                <FancyCheckbox
                                    className={styles.checkbox}
                                    id="settings-confirmLargeStackDelete"
                                    checked={props.confirmLargeStackDelete}
                                    onChange={e => props.onSetConfirmLargeStackDelete(e.target.checked)}
                                />
                                {props.intl.formatMessage(messages.confirmLargeStackDelete)}
                            </span>
                        </label>
                    )}
                />
            )}

            <Header>{props.intl.formatMessage(messages.blockAppearanceHeading)}</Header>

            {includesQuery(
                props.searchQuery,
                props.intl.formatMessage(messages.prependExtender),
                'extendable blocks extender arrows extend buttons input position'
            ) && (
                <Setting
                    active={props.blocklyFeatureFlags.prependExtender}
                    help={props.intl.formatMessage(messages.prependExtenderHelp)}
                    primary={(
                        <label className={styles.label} htmlFor="settings-prependExtender">
                            <span className={styles.checkboxLabel}>
                                <FancyCheckbox
                                    className={styles.checkbox}
                                    id="settings-prependExtender"
                                    checked={props.blocklyFeatureFlags.prependExtender}
                                    onChange={e => props.onSetBlocklyFeatureFlag('prependExtender', e.target.checked)}
                                />
                                {props.intl.formatMessage(messages.prependExtender)}
                            </span>
                        </label>
                    )}
                />
            )}

            {includesQuery(
                props.searchQuery,
                props.intl.formatMessage(messages.featureJoinedStackCorners),
                'joined corners block shape stack corners'
            ) && (
                <Setting
                    active={Boolean(props.blocklyFeatureFlags.enableJoinedStackCorners)}
                    help={props.intl.formatMessage(messages.featureJoinedStackCornersHelp)}
                    primary={(
                        <label className={styles.label} htmlFor="settings-enableJoinedStackCorners">
                            <span className={styles.checkboxLabel}>
                                <FancyCheckbox
                                    className={styles.checkbox}
                                    id="settings-enableJoinedStackCorners"
                                    checked={Boolean(props.blocklyFeatureFlags.enableJoinedStackCorners)}
                                    onChange={e => props.onSetBlocklyFeatureFlag('enableJoinedStackCorners', e.target.checked)}
                                />
                                {props.intl.formatMessage(messages.featureJoinedStackCorners)}
                            </span>
                        </label>
                    )}
                />
            )}

            {includesQuery(
                props.searchQuery,
                props.intl.formatMessage(messages.extensionBlockIcons),
                'extension icon blockiconuri block icon uri'
            ) && (
                <Setting
                    active={props.blocklyFeatureFlags.enableExtensionBlockIconURIs !== false}
                    help={props.intl.formatMessage(messages.extensionBlockIconsHelp)}
                    primary={(
                        <label className={styles.label} htmlFor="settings-enableExtensionBlockIconURIs">
                            <span className={styles.checkboxLabel}>
                                <FancyCheckbox
                                    className={styles.checkbox}
                                    id="settings-enableExtensionBlockIconURIs"
                                    checked={props.blocklyFeatureFlags.enableExtensionBlockIconURIs !== false}
                                    onChange={e => props.onSetBlocklyFeatureFlag('enableExtensionBlockIconURIs', e.target.checked)}
                                />
                                {props.intl.formatMessage(messages.extensionBlockIcons)}
                            </span>
                        </label>
                    )}
                />
            )}

            {includesQuery(props.searchQuery, props.intl.formatMessage(messages.resetBlocks)) && (
                <div className={classNames(styles.setting, styles.workspaceReset)}>
                    <button
                        type="button"
                        className={styles.button}
                        onClick={props.onResetBlocksSettings}
                    >
                        {props.intl.formatMessage(messages.resetBlocks)}
                    </button>
                </div>
            )}
        </React.Fragment>
    );
};

BlocksSettings.propTypes = {
    blocklyFeatureFlags: PropTypes.objectOf(PropTypes.oneOfType([PropTypes.bool, PropTypes.oneOf(['off', 'subtle', 'violence'])])).isRequired,
    intl: intlShape,
    onSetBlocklyFeatureFlag: PropTypes.func.isRequired,
    searchQuery: PropTypes.string,
    confirmLargeStackDelete: PropTypes.bool.isRequired,
    onSetConfirmLargeStackDelete: PropTypes.func.isRequired,
    onResetBlocksSettings: PropTypes.func.isRequired,
    onSetSnapStrength: PropTypes.func.isRequired,
    snapStrength: PropTypes.oneOf(['soft', 'normal', 'strong']).isRequired
};

export default BlocksSettings;
