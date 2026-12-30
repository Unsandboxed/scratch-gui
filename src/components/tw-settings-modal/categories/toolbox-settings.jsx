import {defineMessages, intlShape} from 'react-intl';
import PropTypes from 'prop-types';
import React from 'react';
import classNames from 'classnames';
import FancyCheckbox from '../../tw-fancy-checkbox/checkbox.jsx';
import FancyDropdown from '../../tw-fancy-dropdown/fancy-dropdown.jsx';
import styles from '../settings-modal.css';
import MotionEffect from '../motion-effect.jsx';
import {STYLE_MODERN} from '../../../lib/themes';
import {Header, includesQuery, Setting} from '../settings-controls.jsx';

const messages = defineMessages({
    categoriesHeading: {defaultMessage: 'Categories & Navigation', id: 'tw.settingsModal.categoriesHeading'},
    paletteHeading: {defaultMessage: 'Block Palette', id: 'tw.settingsModal.paletteHeading'},
    feedbackHeading: {defaultMessage: 'Visual Feedback', id: 'tw.settingsModal.feedbackHeading'},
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
    resetToolbox: {defaultMessage: 'Reset Toolbox Settings', id: 'tw.settingsModal.resetToolbox'},
    legacyToolbox: {defaultMessage: 'Use legacy toolbox', id: 'tw.settingsModal.legacyToolbox'},
    legacyToolboxHelp: {
        defaultMessage: 'Show the older set of blocks and categories in the palette. Blocks already in your project are not changed.',
        id: 'tw.settingsModal.legacyToolboxHelp'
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

const toolboxOptions = {
    deleteOverlay: {
        key: 'enableModernToolboxDeleteOverlay',
        modernOnly: true,
        message: messages.featureModernToolboxDeleteOverlay,
        helpMessage: messages.featureModernToolboxDeleteOverlayHelp,
        searchTerms: ['toolbox delete overlay drag']
    },
    scrollMemory: {
        key: 'enableCategoryScrollOffsetMemory',
        modernOnly: true,
        message: messages.featureSaveScrollPosition,
        helpMessage: messages.featureSaveScrollPositionHelp,
        searchTerms: ['remember toolbox scroll position']
    },
    hoverOverflow: {
        key: 'enableFlyoutHoverOverflow',
        message: messages.flyoutHoverOverflow,
        helpMessage: messages.flyoutHoverOverflowHelp,
        searchTerms: ['flyout overflow clip palette']
    }
};

const ToolboxSettings = props => {
    const isModernStyle = props.theme.style === STYLE_MODERN;
    const modernNavigationTweaksEnabled = Boolean(
        props.blocklyFeatureFlags.enableModernCategoryDeselect &&
        props.blocklyFeatureFlags.enableModernFlyoutScrollToTopChevron &&
        props.blocklyFeatureFlags.enableModernFlyoutEdgeFade
    );

    const showHeadings = !(props.searchQuery || '').trim();
    const renderOption = option => {
        const label = props.intl.formatMessage(option.message);
        if ((option.modernOnly && !isModernStyle) || !includesQuery(props.searchQuery, label, ...option.searchTerms)) {
            return null;
        }
        return (
            <Setting
                active={Boolean(props.blocklyFeatureFlags[option.key])}
                help={props.intl.formatMessage(option.helpMessage)}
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
    };
    return (
        <React.Fragment>
            {showHeadings && <Header>{props.intl.formatMessage(messages.categoriesHeading)}</Header>}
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

            {renderOption(toolboxOptions.scrollMemory)}

            {showHeadings && <Header>{props.intl.formatMessage(messages.paletteHeading)}</Header>}
            {includesQuery(props.searchQuery, props.intl.formatMessage(messages.legacyToolbox), 'toolbox xml') && (
                <Setting
                    active={props.legacyToolbox}
                    help={props.intl.formatMessage(messages.legacyToolboxHelp)}
                    primary={(
                        <label className={styles.checkboxLabel} htmlFor="settings-legacy-toolbox">
                            <FancyCheckbox
                                className={styles.checkbox}
                                id="settings-legacy-toolbox"
                                checked={props.legacyToolbox}
                                onChange={e => props.onSetLegacyToolbox(e.target.checked)}
                            />
                            {props.intl.formatMessage(messages.legacyToolbox)}
                        </label>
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

            {renderOption(toolboxOptions.hoverOverflow)}

            {showHeadings && <Header>{props.intl.formatMessage(messages.feedbackHeading)}</Header>}
            <MotionEffect {...props} effect="toolbox" />
            {renderOption(toolboxOptions.deleteOverlay)}

            {includesQuery(props.searchQuery, props.intl.formatMessage(messages.resetToolbox)) && (
                <div className={classNames(styles.setting, styles.workspaceReset)}>
                    <button type="button" className={styles.button} onClick={props.onResetToolboxSettings}>
                        {props.intl.formatMessage(messages.resetToolbox)}
                    </button>
                </div>
            )}
        </React.Fragment>
    );
};

ToolboxSettings.propTypes = {
    blocklyFeatureFlags: PropTypes.objectOf(PropTypes.oneOfType([PropTypes.bool, PropTypes.oneOf(['off', 'subtle', 'violence'])])).isRequired,
    intl: intlShape,
    onSetBlocklyFeatureFlag: PropTypes.func.isRequired,
    searchQuery: PropTypes.string,
    categoryDrag: PropTypes.bool.isRequired,
    hasCategoryOrder: PropTypes.bool.isRequired,
    onSetCategoryDrag: PropTypes.func.isRequired,
    onResetCategoryOrder: PropTypes.func.isRequired,
    flyoutPreviewSize: PropTypes.oneOf(['small', 'normal', 'large']).isRequired,
    legacyToolbox: PropTypes.bool.isRequired,
    onSetLegacyToolbox: PropTypes.func.isRequired,
    onResetToolboxSettings: PropTypes.func.isRequired,
    onSetFlyoutPreviewSize: PropTypes.func.isRequired,
    theme: PropTypes.object.isRequired
};

export default ToolboxSettings;
