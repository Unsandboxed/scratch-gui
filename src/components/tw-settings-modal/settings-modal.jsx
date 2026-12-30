import {defineMessages, intlShape, injectIntl} from 'react-intl';
import PropTypes from 'prop-types';
import React from 'react';
import classNames from 'classnames';
import Box from '../box/box.jsx';
import Modal from '../../containers/modal.jsx';
import AddonsIframeContainer from './categories/addons-iframe-container.jsx';
import AppearanceSettings from './categories/appearance-settings.jsx';
import BlocksSettings from './categories/blocks-settings.jsx';
import ProjectSettings from './categories/project-settings.jsx';
import downloadBlob from '../../lib/download-blob.js';
import styles from './settings-modal.css';
import {Theme} from '../../lib/themes';

const messages = defineMessages({
    title: {
        defaultMessage: 'Advanced Settings',
        description: 'Title of settings modal',
        id: 'tw.settingsModal.title'
    },
    categoryProject: {
        defaultMessage: 'Project',
        description: 'Settings modal category for project options',
        id: 'tw.settingsModal.categoryProject'
    },
    categoryAppearance: {
        defaultMessage: 'Appearance',
        description: 'Settings modal category for appearance options',
        id: 'tw.settingsModal.categoryAppearance'
    },
    categoryBlocks: {
        defaultMessage: 'Workspace',
        description: 'Settings modal category for blocks options',
        id: 'tw.settingsModal.categoryBlocks'
    },
    categoryAddons: {
        defaultMessage: 'Addons',
        description: 'Settings modal category for addon options',
        id: 'tw.settingsModal.categoryAddons'
    },
    searchSettings: {
        defaultMessage: 'Search settings',
        description: 'Placeholder for settings search input',
        id: 'tw.settingsModal.searchSettings'
    }
});

const CATEGORY_PROJECT = 'project';
const CATEGORY_APPEARANCE = 'appearance';
const CATEGORY_BLOCKS = 'blocks';
const CATEGORY_ADDONS = 'addons';

const SearchInput = props => (
    <div className={styles.searchRow}>
        <input
            type="search"
            className={styles.searchInput}
            value={props.value}
            onChange={e => props.onChange(e.target.value)}
            placeholder={props.intl.formatMessage(messages.searchSettings)}
        />
    </div>
);

SearchInput.propTypes = {
    intl: intlShape,
    onChange: PropTypes.func,
    value: PropTypes.string
};

const SettingsModalComponent = props => {
    const [category, setCategory] = React.useState(props.initialCategory || CATEGORY_PROJECT);
    const [searchQuery, setSearchQuery] = React.useState('');

    const handleSelectCategory = nextCategory => {
        setCategory(nextCategory);
        setSearchQuery('');
    };

    React.useEffect(() => {
        setCategory(props.initialCategory || CATEGORY_PROJECT);
        setSearchQuery('');
    }, [props.initialCategory]);

    return (
        <Modal
            className={styles.modalContent}
            onRequestClose={props.onClose}
            contentLabel={props.intl.formatMessage(messages.title)}
            id="settingsModal"
        >
            <Box className={styles.body}>
                <Box className={styles.menu}>
                    <button
                        type="button"
                        className={classNames(styles.category, {[styles.active]: category === CATEGORY_PROJECT})}
                        onClick={() => handleSelectCategory(CATEGORY_PROJECT)}
                    >
                        {props.intl.formatMessage(messages.categoryProject)}
                    </button>
                    <div className={styles.divider} />
                    <button
                        type="button"
                        className={classNames(styles.category, {[styles.active]: category === CATEGORY_APPEARANCE})}
                        onClick={() => handleSelectCategory(CATEGORY_APPEARANCE)}
                    >
                        {props.intl.formatMessage(messages.categoryAppearance)}
                    </button>
                    <button
                        type="button"
                        className={classNames(styles.category, {[styles.active]: category === CATEGORY_BLOCKS})}
                        onClick={() => handleSelectCategory(CATEGORY_BLOCKS)}
                    >
                        {props.intl.formatMessage(messages.categoryBlocks)}
                    </button>
                    <div className={styles.divider} />
                    <button
                        type="button"
                        className={classNames(styles.category, {[styles.active]: category === CATEGORY_ADDONS})}
                        onClick={() => handleSelectCategory(CATEGORY_ADDONS)}
                    >
                        {props.intl.formatMessage(messages.categoryAddons)}
                    </button>
                </Box>

                <Box className={classNames(styles.content, {
                    [styles.addonsContentPane]: category === CATEGORY_ADDONS
                })}>
                    {category !== CATEGORY_ADDONS && (
                        <SearchInput
                            intl={props.intl}
                            value={searchQuery}
                            onChange={setSearchQuery}
                        />
                    )}
                    {category === CATEGORY_APPEARANCE ? (
                        <div className={styles.categoryPane}>
                            <AppearanceSettings
                                {...props}
                                searchQuery={searchQuery}
                            />
                        </div>
                    ) : category === CATEGORY_BLOCKS ? (
                        <div className={styles.categoryPane}>
                            <BlocksSettings
                                {...props}
                                searchQuery={searchQuery}
                            />
                        </div>
                    ) : category === CATEGORY_ADDONS ? (
                        <div className={classNames(styles.categoryPane, styles.addonsCategoryPane)}>
                            <AddonsIframeContainer />
                        </div>
                    ) : (
                        <div className={styles.categoryPane}>
                            <ProjectSettings
                                {...props}
                                searchQuery={searchQuery}
                            />
                        </div>
                    )}
                </Box>
            </Box>
        </Modal>
    );
};

SettingsModalComponent.propTypes = {
    blocklyFeatureFlags: PropTypes.objectOf(PropTypes.oneOfType([PropTypes.bool, PropTypes.oneOf(['off', 'subtle', 'violence'])])),
    cloneLimit: PropTypes.number,
    confirmLargeStackDelete: PropTypes.bool,
    disableCompiler: PropTypes.bool,
    enableFencing: PropTypes.bool,
    flyoutPreviewSize: PropTypes.oneOf(['small', 'normal', 'large']),
    framerate: PropTypes.number,
    forceAccentInDarkMode: PropTypes.bool,
    highQualityPen: PropTypes.bool,
    infiniteClones: PropTypes.bool,
    initialCategory: PropTypes.oneOf([CATEGORY_PROJECT, CATEGORY_APPEARANCE, CATEGORY_BLOCKS, CATEGORY_ADDONS]),
    interpolation: PropTypes.bool,
    intl: intlShape,
    isEmbedded: PropTypes.bool,
    motionEffects: PropTypes.objectOf(PropTypes.bool),
    modalBlurEnabled: PropTypes.bool,
    onApplyStagePreset: PropTypes.func,
    onChangeTheme: PropTypes.func,
    onClose: PropTypes.func,
    onCustomizeFramerate: PropTypes.func,
    onDisableCompilerChange: PropTypes.func,
    onEnableFencingChange: PropTypes.func,
    onExportSettings: PropTypes.func,
    onFramerateChange: PropTypes.func,
    onHighQualityPenChange: PropTypes.func,
    onInfiniteClonesChange: PropTypes.func,
    onInterpolationChange: PropTypes.func,
    onRemoveLimitsChange: PropTypes.func,
    onResetBlocklyFeatureFlags: PropTypes.func,
    onResetProjectSettings: PropTypes.func,
    onResetWorkspaceSettings: PropTypes.func,
    onSetBlocklyFeatureFlag: PropTypes.func,
    onSetCloneLimit: PropTypes.func,
    onSetForceAccentInDarkMode: PropTypes.func,
    onSetConfirmLargeStackDelete: PropTypes.func,
    onSetFlyoutPreviewSize: PropTypes.func,
    onSetInfiniteClones: PropTypes.func,
    onSetModalBlurEnabled: PropTypes.func,
    onSetMotionEffect: PropTypes.func,
    onSetRememberToolboxCategory: PropTypes.func,
    onSetStageOnLeft: PropTypes.func,
    onResetAppearanceSettings: PropTypes.func,
    onResetBlocksSettings: PropTypes.func,
    onSetSnapStrength: PropTypes.func,
    onSetSpriteSelectorDensity: PropTypes.func,
    onSetTurboMode: PropTypes.func,
    onSetUiScale: PropTypes.func,
    onStickyCameraChange: PropTypes.func,
    onWarpTimerChange: PropTypes.func,
    rememberToolboxCategory: PropTypes.bool,
    stageOnLeft: PropTypes.bool,
    removeLimits: PropTypes.bool,
    snapStrength: PropTypes.oneOf(['soft', 'normal', 'strong']),
    spriteSelectorDensity: PropTypes.oneOf(['comfortable', 'compact', 'ultra']),
    stickyCamera: PropTypes.bool,
    theme: PropTypes.instanceOf(Theme),
    turboMode: PropTypes.bool,
    uiScale: PropTypes.number,
    warpTimer: PropTypes.bool
};

const exportSettingsToFile = settings => {
    const blob = new Blob([JSON.stringify(settings)]);
    downloadBlob('unsandboxed-addon-settings.json', blob);
};

SettingsModalComponent.defaultProps = {
    initialCategory: CATEGORY_PROJECT,
    onExportSettings: exportSettingsToFile
};

export default injectIntl(SettingsModalComponent);
