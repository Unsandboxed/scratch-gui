import {defineMessages, intlShape, injectIntl} from 'react-intl';
import PropTypes from 'prop-types';
import React from 'react';
import classNames from 'classnames';
import bindAll from 'lodash.bindall';
import FancyCheckbox from '../../tw-fancy-checkbox/checkbox.jsx';
import FancyDropdown from '../../tw-fancy-dropdown/fancy-dropdown.jsx';
import helpIcon from '../help-icon.svg';
import styles from '../settings-modal.css';
import MotionEffect from '../motion-effect.jsx';
import {STYLE_MODERN} from '../../../lib/themes';

const messages = defineMessages({
    help: {
        defaultMessage: 'Click for help',
        description: 'Hover text of help icon in settings',
        id: 'tw.settingsModal.help'
    },
    toolboxHeading: {
        defaultMessage: 'Toolbox',
        description: 'Workspace settings section heading for toolbox options',
        id: 'tw.settingsModal.toolboxHeading'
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
    featureModernNavigationTweaks: {
        defaultMessage: 'Enhanced Toolbox Navigation',
        description: 'Combined setting label for modern category deselect, flyout chevron, and edge fade',
        id: 'tw.settingsModal.featureModernNavigationTweaks'
    },
    featureModernNavigationTweaksHelp: {
        defaultMessage: 'Improves toolbox navigation by allowing category deselect and adding modern navigation affordances.',
        description: 'Help text for enhanced toolbox navigation setting',
        id: 'tw.settingsModal.featureModernNavigationTweaksHelp'
    },
    featureModernToolboxDeleteOverlay: {
        defaultMessage: 'Show Toolbox Delete Overlay',
        description: 'Blocks setting label',
        id: 'tw.settingsModal.featureModernToolboxDeleteOverlay'
    },
    featureModernToolboxDeleteOverlayHelp: {
        defaultMessage: 'Shows a visual delete target overlay to make drag-to-delete clearer.',
        description: 'Help text for toolbox delete overlay setting',
        id: 'tw.settingsModal.featureModernToolboxDeleteOverlayHelp'
    },
    featureSaveScrollPosition: {
        defaultMessage: 'Remember Toolbox Scroll Position',
        description: 'Blocks setting label',
        id: 'tw.settingsModal.featureSaveScrollPosition'
    },
    flyoutHoverOverflow: {
        defaultMessage: 'Show wide blocks beyond the toolbox on hover',
        description: 'Workspace setting for wide blocks in the palette',
        id: 'tw.settingsModal.flyoutHoverOverflow'
    },
    flyoutHoverOverflowHelp: {
        defaultMessage: 'Turn this off to keep blocks clipped to the edge of the toolbox.',
        description: 'Help text for toolbox hover overflow',
        id: 'tw.settingsModal.flyoutHoverOverflowHelp'
    },
    featureSaveScrollPositionHelp: {
        defaultMessage: 'Keeps your previous toolbox scroll position when switching categories.',
        description: 'Help text for remembering toolbox scroll position setting',
        id: 'tw.settingsModal.featureSaveScrollPositionHelp'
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
    categoryClickBehavior: {
        defaultMessage: 'Category Click Behavior',
        description: 'Blocks setting label',
        id: 'tw.settingsModal.categoryClickBehavior'
    },
    categoryClickBehaviorHelp: {
        defaultMessage: 'Controls what happens when you click the currently selected toolbox category.',
        description: 'Help text for category click behavior setting',
        id: 'tw.settingsModal.categoryClickBehaviorHelp'
    },
    categoryClickKeepOpen: {
        defaultMessage: 'Jump to start',
        description: 'Blocks setting option',
        id: 'tw.settingsModal.categoryClickKeepOpen'
    },
    categoryClickCollapse: {
        defaultMessage: 'Collapse toolbox',
        description: 'Blocks setting option',
        id: 'tw.settingsModal.categoryClickCollapse'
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
    toolboxPreviewSize: {
        defaultMessage: 'Toolbox Block Preview Size',
        description: 'Workspace setting label for flyout block preview scale',
        id: 'tw.settingsModal.toolboxPreviewSize'
    },
    toolboxPreviewSizeHelp: {
        defaultMessage: 'Changes block preview size in the toolbox flyout.',
        description: 'Help text for toolbox block preview size setting',
        id: 'tw.settingsModal.toolboxPreviewSizeHelp'
    },
    toolboxPreviewSizeSmall: {
        defaultMessage: 'Small',
        description: 'Workspace setting option for small flyout block previews',
        id: 'tw.settingsModal.toolboxPreviewSizeSmall'
    },
    toolboxPreviewSizeNormal: {
        defaultMessage: 'Normal',
        description: 'Workspace setting option for normal flyout block previews',
        id: 'tw.settingsModal.toolboxPreviewSizeNormal'
    },
    toolboxPreviewSizeLarge: {
        defaultMessage: 'Large',
        description: 'Workspace setting option for large flyout block previews',
        id: 'tw.settingsModal.toolboxPreviewSizeLarge'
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
    resetWorkspaceSettings: {
        defaultMessage: 'Reset Workspace Settings',
        description: 'Button label to reset all workspace settings on this page',
        id: 'tw.settingsModal.resetWorkspaceSettings'
    },
    allowCategoryDrag: {
        defaultMessage: 'Allow dragging toolbox categories',
        description: 'Toggle drag reordering of built-in and extension categories',
        id: 'tw.settingsModal.allowCategoryDrag'
    },
    categoryDragHelp: {
        defaultMessage: 'Drag a category to move it. On touchscreens, hold it first. Turn this off to lock your order.',
        description: 'Explains the toolbox reorder gesture and lock',
        id: 'tw.settingsModal.categoryDragHelp'
    },
    resetCategoryOrder: {
        defaultMessage: 'Reset category order',
        description: 'Restore the default toolbox category order',
        id: 'tw.settingsModal.resetCategoryOrder'
    }
});

const BLOCKS_OPTIONS = [
    {
        key: 'enableModernToolboxDeleteOverlay',
        modernOnly: true,
        message: messages.featureModernToolboxDeleteOverlay,
        helpMessage: messages.featureModernToolboxDeleteOverlayHelp,
        searchTerms: ['toolbox delete overlay drag']
    },
    {
        key: 'enableCategoryScrollOffsetMemory',
        modernOnly: true,
        message: messages.featureSaveScrollPosition,
        helpMessage: messages.featureSaveScrollPositionHelp,
        searchTerms: ['remember toolbox scroll position']
    },
    {
        key: 'enableFlyoutHoverOverflow',
        message: messages.flyoutHoverOverflow,
        helpMessage: messages.flyoutHoverOverflowHelp,
        searchTerms: ['flyout overflow clip palette']
    }
];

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

const BlocksSettings = props => {
    const isModernStyle = props.theme.style === STYLE_MODERN;
    const modernNavigationTweaksEnabled = Boolean(
        props.blocklyFeatureFlags.enableModernCategoryDeselect &&
        props.blocklyFeatureFlags.enableModernFlyoutScrollToTopChevron &&
        props.blocklyFeatureFlags.enableModernFlyoutEdgeFade
    );

    return (
        <React.Fragment>
            <Header>{props.intl.formatMessage(messages.toolboxHeading)}</Header>
            <MotionEffect {...props} effect="toolbox" />
            {includesQuery(props.searchQuery, props.intl.formatMessage(messages.allowCategoryDrag),
                props.intl.formatMessage(messages.resetCategoryOrder), 'reorder extensions') && (
                <Setting
                    active={props.categoryDrag}
                    inlineSecondary
                    help={props.intl.formatMessage(messages.categoryDragHelp)}
                    primary={(
                        <label className={styles.checkboxLabel} htmlFor="settings-category-drag">
                            <FancyCheckbox
                                className={styles.checkbox}
                                id="settings-category-drag"
                                checked={props.categoryDrag}
                                onChange={e => props.onSetCategoryDrag(e.target.checked)}
                            />
                            {props.intl.formatMessage(messages.allowCategoryDrag)}
                        </label>
                    )}
                    secondary={props.hasCategoryOrder && (
                        <button type="button" className={styles.resetCategoryOrder} onClick={props.onResetCategoryOrder}>
                            {props.intl.formatMessage(messages.resetCategoryOrder)}
                        </button>
                    )}
                />
            )}

            {isModernStyle && includesQuery(
                props.searchQuery,
                props.intl.formatMessage(messages.featureModernNavigationTweaks),
                'toolbox navigation modern category'
            ) && (
                <Setting
                    active={modernNavigationTweaksEnabled}
                    help={props.intl.formatMessage(messages.featureModernNavigationTweaksHelp)}
                    primary={(
                        <label className={styles.label} htmlFor="settings-modern-navigation-tweaks">
                            <span className={styles.checkboxLabel}>
                                <FancyCheckbox
                                    className={styles.checkbox}
                                    id="settings-modern-navigation-tweaks"
                                    checked={modernNavigationTweaksEnabled}
                                    onChange={e => {
                                        const enabled = e.target.checked;
                                        props.onSetBlocklyFeatureFlag('enableModernCategoryDeselect', enabled);
                                        props.onSetBlocklyFeatureFlag('enableModernFlyoutScrollToTopChevron', enabled);
                                        props.onSetBlocklyFeatureFlag('enableModernFlyoutEdgeFade', enabled);
                                    }}
                                />
                                {props.intl.formatMessage(messages.featureModernNavigationTweaks)}
                            </span>
                        </label>
                    )}
                />
            )}

            {BLOCKS_OPTIONS.map(option => {
                if (option.modernOnly && !isModernStyle) return null;
                const label = props.intl.formatMessage(option.message);
                const help = props.intl.formatMessage(option.helpMessage);
                const searchTerms = option.searchTerms || [];
                if (!includesQuery(props.searchQuery, label, ...searchTerms)) {
                    return null;
                }

                return (
                    <Setting
                        key={option.key}
                        active={Boolean(props.blocklyFeatureFlags[option.key])}
                        help={help}
                        primary={(
                            <label className={styles.label} htmlFor={`settings-${option.key}`}>
                                <span className={styles.checkboxLabel}>
                                    <FancyCheckbox
                                        className={styles.checkbox}
                                        id={`settings-${option.key}`}
                                        checked={Boolean(props.blocklyFeatureFlags[option.key])}
                                        onChange={e => props.onSetBlocklyFeatureFlag(option.key, e.target.checked)}
                                    />
                                    {label}
                                </span>
                            </label>
                        )}
                    />
                );
            })}

            {includesQuery(props.searchQuery, props.intl.formatMessage(messages.categoryClickBehavior), 'category click toolbox collapse keep open') && (
                <Setting
                    active={Boolean(props.blocklyFeatureFlags.enableModernCategoryDeselect)}
                    help={props.intl.formatMessage(messages.categoryClickBehaviorHelp)}
                    inlineSecondary
                    primary={props.intl.formatMessage(messages.categoryClickBehavior)}
                    secondary={(
                        <FancyDropdown
                            className={styles.selectControl}
                            value={props.blocklyFeatureFlags.enableModernCategoryDeselect ? 'collapse' : 'keep-open'}
                            options={[
                                {
                                    value: 'keep-open',
                                    label: props.intl.formatMessage(messages.categoryClickKeepOpen)
                                },
                                {
                                    value: 'collapse',
                                    label: props.intl.formatMessage(messages.categoryClickCollapse)
                                }
                            ]}
                            onChange={e => props.onSetBlocklyFeatureFlag('enableModernCategoryDeselect', e.target.value === 'collapse')}
                            ariaLabel={props.intl.formatMessage(messages.categoryClickBehavior)}
                        />
                    )}
                />
            )}

            {includesQuery(props.searchQuery, props.intl.formatMessage(messages.toolboxPreviewSize), 'toolbox flyout preview size block') && (
                <Setting
                    active={props.flyoutPreviewSize !== 'normal'}
                    help={props.intl.formatMessage(messages.toolboxPreviewSizeHelp)}
                    inlineSecondary
                    primary={props.intl.formatMessage(messages.toolboxPreviewSize)}
                    secondary={(
                        <FancyDropdown
                            className={styles.selectControl}
                            value={props.flyoutPreviewSize}
                            options={[
                                {
                                    value: 'small',
                                    label: props.intl.formatMessage(messages.toolboxPreviewSizeSmall)
                                },
                                {
                                    value: 'normal',
                                    label: props.intl.formatMessage(messages.toolboxPreviewSizeNormal)
                                },
                                {
                                    value: 'large',
                                    label: props.intl.formatMessage(messages.toolboxPreviewSizeLarge)
                                }
                            ]}
                            onChange={e => props.onSetFlyoutPreviewSize(e.target.value)}
                            ariaLabel={props.intl.formatMessage(messages.toolboxPreviewSize)}
                        />
                    )}
                />
            )}

            <Header>{props.intl.formatMessage(messages.draggingHeading)}</Header>
            <MotionEffect {...props} effect="wrap" />
            <MotionEffect {...props} effect="slide" />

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

            {includesQuery(props.searchQuery, props.intl.formatMessage(messages.resetWorkspaceSettings)) && (
                <div className={classNames(styles.setting, styles.workspaceReset)}>
                    <button
                        type="button"
                        className={styles.button}
                        onClick={props.onResetBlocksSettings}
                    >
                        {props.intl.formatMessage(messages.resetWorkspaceSettings)}
                    </button>
                </div>
            )}
        </React.Fragment>
    );
};

BlocksSettings.propTypes = {
    categoryDrag: PropTypes.bool.isRequired,
    hasCategoryOrder: PropTypes.bool.isRequired,
    onSetCategoryDrag: PropTypes.func.isRequired,
    onResetCategoryOrder: PropTypes.func.isRequired,
    blocklyFeatureFlags: PropTypes.objectOf(PropTypes.oneOfType([PropTypes.bool, PropTypes.oneOf(['off', 'subtle', 'violence'])])).isRequired,
    confirmLargeStackDelete: PropTypes.bool.isRequired,
    flyoutPreviewSize: PropTypes.oneOf(['small', 'normal', 'large']).isRequired,
    intl: intlShape,
    onChangeTheme: PropTypes.func.isRequired,
    onSetBlocklyFeatureFlag: PropTypes.func.isRequired,
    onSetConfirmLargeStackDelete: PropTypes.func.isRequired,
    onSetFlyoutPreviewSize: PropTypes.func.isRequired,
    onResetBlocksSettings: PropTypes.func.isRequired,
    onSetSnapStrength: PropTypes.func.isRequired,
    searchQuery: PropTypes.string,
    snapStrength: PropTypes.oneOf(['soft', 'normal', 'strong']).isRequired,
    theme: PropTypes.object.isRequired
};

export default BlocksSettings;
