const EDITOR_SHORTCUTS_STORAGE_KEY = 'tw:editorShortcuts';

const SHORTCUT_ACTION_OPEN_PROJECT_SETTINGS = 'openProjectSettings';
const SHORTCUT_ACTION_OPEN_APPEARANCE_SETTINGS = 'openAppearanceSettings';
const SHORTCUT_ACTION_OPEN_WORKSPACE_SETTINGS = 'openWorkspaceSettings';
const SHORTCUT_ACTION_OPEN_ADDONS_SETTINGS = 'openAddonsSettings';
const SHORTCUT_ACTION_WORKSPACE_CLEAN_UP = 'workspaceCleanUp';
const SHORTCUT_ACTION_WORKSPACE_CENTER = 'workspaceCenter';
const SHORTCUT_ACTION_WORKSPACE_EXTEND_SELECTED = 'workspaceExtendSelected';
const SHORTCUT_ACTION_WORKSPACE_RETRACT_SELECTED = 'workspaceRetractSelected';
const SHORTCUT_ACTION_WORKSPACE_HIDE_CHAFF = 'workspaceHideChaff';
const SHORTCUT_ACTION_WORKSPACE_DELETE_SELECTED = 'workspaceDeleteSelected';
const SHORTCUT_ACTION_WORKSPACE_COPY_SELECTED = 'workspaceCopySelected';
const SHORTCUT_ACTION_WORKSPACE_CUT_SELECTED = 'workspaceCutSelected';
const SHORTCUT_ACTION_WORKSPACE_PASTE = 'workspacePaste';
const SHORTCUT_ACTION_WORKSPACE_UNDO = 'workspaceUndo';
const SHORTCUT_ACTION_WORKSPACE_REDO = 'workspaceRedo';

const SHORTCUT_CATEGORY_NAVIGATION = 'navigation';
const SHORTCUT_CATEGORY_WORKSPACE = 'workspace';
const SHORTCUT_CATEGORY_ADDONS = 'addons';

const SHORTCUT_CATEGORIES = [
    SHORTCUT_CATEGORY_NAVIGATION,
    SHORTCUT_CATEGORY_WORKSPACE,
    SHORTCUT_CATEGORY_ADDONS
];

const SHORTCUT_ACTIONS = [
    SHORTCUT_ACTION_OPEN_PROJECT_SETTINGS,
    SHORTCUT_ACTION_OPEN_APPEARANCE_SETTINGS,
    SHORTCUT_ACTION_OPEN_WORKSPACE_SETTINGS,
    SHORTCUT_ACTION_OPEN_ADDONS_SETTINGS,
    SHORTCUT_ACTION_WORKSPACE_CLEAN_UP,
    SHORTCUT_ACTION_WORKSPACE_CENTER,
    SHORTCUT_ACTION_WORKSPACE_EXTEND_SELECTED,
    SHORTCUT_ACTION_WORKSPACE_RETRACT_SELECTED,
    SHORTCUT_ACTION_WORKSPACE_HIDE_CHAFF,
    SHORTCUT_ACTION_WORKSPACE_DELETE_SELECTED,
    SHORTCUT_ACTION_WORKSPACE_COPY_SELECTED,
    SHORTCUT_ACTION_WORKSPACE_CUT_SELECTED,
    SHORTCUT_ACTION_WORKSPACE_PASTE,
    SHORTCUT_ACTION_WORKSPACE_UNDO,
    SHORTCUT_ACTION_WORKSPACE_REDO
];

const SHORTCUT_ACTION_CATEGORY = {
    [SHORTCUT_ACTION_OPEN_PROJECT_SETTINGS]: SHORTCUT_CATEGORY_NAVIGATION,
    [SHORTCUT_ACTION_OPEN_APPEARANCE_SETTINGS]: SHORTCUT_CATEGORY_NAVIGATION,
    [SHORTCUT_ACTION_OPEN_WORKSPACE_SETTINGS]: SHORTCUT_CATEGORY_NAVIGATION,
    [SHORTCUT_ACTION_OPEN_ADDONS_SETTINGS]: SHORTCUT_CATEGORY_ADDONS,
    [SHORTCUT_ACTION_WORKSPACE_CLEAN_UP]: SHORTCUT_CATEGORY_WORKSPACE,
    [SHORTCUT_ACTION_WORKSPACE_CENTER]: SHORTCUT_CATEGORY_WORKSPACE,
    [SHORTCUT_ACTION_WORKSPACE_EXTEND_SELECTED]: SHORTCUT_CATEGORY_WORKSPACE,
    [SHORTCUT_ACTION_WORKSPACE_RETRACT_SELECTED]: SHORTCUT_CATEGORY_WORKSPACE,
    [SHORTCUT_ACTION_WORKSPACE_HIDE_CHAFF]: SHORTCUT_CATEGORY_WORKSPACE,
    [SHORTCUT_ACTION_WORKSPACE_DELETE_SELECTED]: SHORTCUT_CATEGORY_WORKSPACE,
    [SHORTCUT_ACTION_WORKSPACE_COPY_SELECTED]: SHORTCUT_CATEGORY_WORKSPACE,
    [SHORTCUT_ACTION_WORKSPACE_CUT_SELECTED]: SHORTCUT_CATEGORY_WORKSPACE,
    [SHORTCUT_ACTION_WORKSPACE_PASTE]: SHORTCUT_CATEGORY_WORKSPACE,
    [SHORTCUT_ACTION_WORKSPACE_UNDO]: SHORTCUT_CATEGORY_WORKSPACE,
    [SHORTCUT_ACTION_WORKSPACE_REDO]: SHORTCUT_CATEGORY_WORKSPACE
};

const DEFAULT_EDITOR_SHORTCUT_CATEGORY_SETTINGS = {
    [SHORTCUT_CATEGORY_NAVIGATION]: {
        disableWhileRunning: false
    },
    [SHORTCUT_CATEGORY_WORKSPACE]: {
        disableWhileRunning: false
    },
    [SHORTCUT_CATEGORY_ADDONS]: {
        disableWhileRunning: false
    }
};

const DEFAULT_EDITOR_SHORTCUTS = {
    [SHORTCUT_ACTION_OPEN_PROJECT_SETTINGS]: {
        enabled: true,
        binding: 'Mod+Shift+P'
    },
    [SHORTCUT_ACTION_OPEN_APPEARANCE_SETTINGS]: {
        enabled: true,
        binding: 'Mod+Shift+A'
    },
    [SHORTCUT_ACTION_OPEN_WORKSPACE_SETTINGS]: {
        enabled: true,
        binding: 'Mod+Shift+B'
    },
    [SHORTCUT_ACTION_OPEN_ADDONS_SETTINGS]: {
        enabled: true,
        binding: 'Mod+Shift+O'
    },
    [SHORTCUT_ACTION_WORKSPACE_CLEAN_UP]: {
        enabled: true,
        binding: 'Shift+Q'
    },
    [SHORTCUT_ACTION_WORKSPACE_CENTER]: {
        enabled: true,
        binding: 'Shift+E'
    },
    [SHORTCUT_ACTION_WORKSPACE_EXTEND_SELECTED]: {
        enabled: false,
        binding: 'Shift+S'
    },
    [SHORTCUT_ACTION_WORKSPACE_RETRACT_SELECTED]: {
        enabled: false,
        binding: 'Shift+W'
    },
    [SHORTCUT_ACTION_WORKSPACE_HIDE_CHAFF]: {
        enabled: true,
        binding: 'Escape'
    },
    [SHORTCUT_ACTION_WORKSPACE_DELETE_SELECTED]: {
        enabled: true,
        binding: 'Backspace'
    },
    [SHORTCUT_ACTION_WORKSPACE_COPY_SELECTED]: {
        enabled: true,
        binding: 'Mod+C'
    },
    [SHORTCUT_ACTION_WORKSPACE_CUT_SELECTED]: {
        enabled: true,
        binding: 'Mod+X'
    },
    [SHORTCUT_ACTION_WORKSPACE_PASTE]: {
        enabled: true,
        binding: 'Mod+V'
    },
    [SHORTCUT_ACTION_WORKSPACE_UNDO]: {
        enabled: true,
        binding: 'Mod+Z'
    },
    [SHORTCUT_ACTION_WORKSPACE_REDO]: {
        enabled: true,
        binding: 'Mod+Shift+Z'
    }
};

const canUseStorage = () => typeof window !== 'undefined' && Boolean(window.localStorage);

const isMac = () => typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || '');

const normalizeKeyToken = token => {
    const value = String(token || '').trim();
    if (!value) return null;

    if (value === ' ') return 'Space';

    const lower = value.toLowerCase();
    if (lower === 'esc') return 'Escape';
    if (lower === 'space' || lower === 'spacebar') return 'Space';
    if (lower === 'up') return 'ArrowUp';
    if (lower === 'down') return 'ArrowDown';
    if (lower === 'left') return 'ArrowLeft';
    if (lower === 'right') return 'ArrowRight';

    if (value.length === 1) {
        return value.toUpperCase();
    }

    return value[0].toUpperCase() + value.slice(1);
};

const parseShortcut = input => {
    const raw = String(input || '').trim();
    if (!raw) return null;

    const parts = raw.split('+').map(part => part.trim()).filter(Boolean);
    if (parts.length === 0) return null;

    const parsed = {
        mod: false,
        ctrl: false,
        cmd: false,
        alt: false,
        shift: false,
        key: null
    };

    for (const part of parts) {
        const lower = part.toLowerCase();

        if (lower === 'mod') {
            parsed.mod = true;
            continue;
        }
        if (lower === 'ctrl' || lower === 'control') {
            parsed.ctrl = true;
            continue;
        }
        if (lower === 'cmd' || lower === 'meta' || lower === 'command') {
            parsed.cmd = true;
            continue;
        }
        if (lower === 'alt' || lower === 'option') {
            parsed.alt = true;
            continue;
        }
        if (lower === 'shift') {
            parsed.shift = true;
            continue;
        }

        if (parsed.key) {
            return null;
        }

        parsed.key = normalizeKeyToken(part);
        if (!parsed.key) {
            return null;
        }
    }

    if (!parsed.key) {
        return null;
    }

    return parsed;
};

const stringifyShortcut = parsed => {
    if (!parsed || !parsed.key) return null;

    const tokens = [];
    if (parsed.mod) tokens.push('Mod');
    if (parsed.ctrl) tokens.push('Ctrl');
    if (parsed.cmd) tokens.push('Cmd');
    if (parsed.alt) tokens.push('Alt');
    if (parsed.shift) tokens.push('Shift');
    tokens.push(parsed.key);
    return tokens.join('+');
};

const normalizeShortcutString = input => {
    const parsed = parseShortcut(input);
    if (!parsed) return null;
    return stringifyShortcut(parsed);
};

const shortcutFromKeyboardEvent = event => {
    if (!event) return null;

    const key = normalizeKeyToken(event.key);
    if (!key) return null;

    if (key === 'Control' || key === 'Meta' || key === 'Alt' || key === 'Shift') {
        return null;
    }

    const parsed = {
        mod: false,
        ctrl: Boolean(event.ctrlKey),
        cmd: Boolean(event.metaKey),
        alt: Boolean(event.altKey),
        shift: Boolean(event.shiftKey),
        key
    };

    return stringifyShortcut(parsed);
};

const formatShortcutForDisplay = shortcut => {
    const parsed = parseShortcut(shortcut);
    if (!parsed) return '';

    const tokens = [];
    if (parsed.mod) {
        tokens.push(isMac() ? 'Cmd' : 'Ctrl');
    }
    if (parsed.ctrl) {
        tokens.push('Ctrl');
    }
    if (parsed.cmd) {
        tokens.push('Cmd');
    }
    if (parsed.alt) {
        tokens.push('Alt');
    }
    if (parsed.shift) {
        tokens.push('Shift');
    }
    tokens.push(parsed.key);

    return tokens.join('+');
};

const getDefaultEditorShortcutBinding = actionId => {
    const item = DEFAULT_EDITOR_SHORTCUTS[actionId];
    return item ? item.binding : null;
};

const getDefaultEditorShortcutCategorySettings = () => {
    const result = {};
    for (const categoryId of SHORTCUT_CATEGORIES) {
        result[categoryId] = {
            disableWhileRunning: Boolean(DEFAULT_EDITOR_SHORTCUT_CATEGORY_SETTINGS[categoryId].disableWhileRunning)
        };
    }
    return result;
};

const getEditorShortcutCategorySettings = settings => {
    const base = getDefaultEditorShortcutCategorySettings();
    const categorySettings = settings && settings._categorySettings;
    if (!categorySettings || typeof categorySettings !== 'object') {
        return base;
    }

    for (const categoryId of SHORTCUT_CATEGORIES) {
        const incoming = categorySettings[categoryId];
        if (!incoming || typeof incoming !== 'object') {
            continue;
        }

        if (typeof incoming.disableWhileRunning === 'boolean') {
            base[categoryId].disableWhileRunning = incoming.disableWhileRunning;
        }
    }

    return base;
};

const readEditorShortcutsSettings = () => {
    const defaults = DEFAULT_EDITOR_SHORTCUTS;
    const result = {};

    for (const actionId of SHORTCUT_ACTIONS) {
        result[actionId] = {
            enabled: defaults[actionId].enabled,
            binding: defaults[actionId].binding
        };
    }

    if (!canUseStorage()) {
        result._categorySettings = getDefaultEditorShortcutCategorySettings();
        return result;
    }

    try {
        const raw = window.localStorage.getItem(EDITOR_SHORTCUTS_STORAGE_KEY);
        if (!raw) return result;

        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return result;

        for (const actionId of SHORTCUT_ACTIONS) {
            const next = parsed[actionId];
            if (!next || typeof next !== 'object') continue;

            if (typeof next.enabled === 'boolean') {
                result[actionId].enabled = next.enabled;
            }

            const normalized = normalizeShortcutString(next.binding);
            if (normalized || next.binding === null) {
                result[actionId].binding = normalized;
            }
        }

        result._categorySettings = getEditorShortcutCategorySettings({
            _categorySettings: parsed._categorySettings
        });
    } catch (e) {
        // Ignore malformed data.
    }

    if (!result._categorySettings) {
        result._categorySettings = getDefaultEditorShortcutCategorySettings();
    }

    return result;
};

const writeEditorShortcutsSettings = settings => {
    if (!canUseStorage()) return;

    const toPersist = {};
    for (const actionId of SHORTCUT_ACTIONS) {
        const base = DEFAULT_EDITOR_SHORTCUTS[actionId];
        const incoming = settings && settings[actionId] ? settings[actionId] : {};

        const enabled = typeof incoming.enabled === 'boolean' ? incoming.enabled : base.enabled;
        const normalizedBinding = incoming.binding === null ? null : normalizeShortcutString(incoming.binding) || base.binding;

        toPersist[actionId] = {
            enabled,
            binding: normalizedBinding
        };
    }

    toPersist._categorySettings = getEditorShortcutCategorySettings(settings);

    window.localStorage.setItem(EDITOR_SHORTCUTS_STORAGE_KEY, JSON.stringify(toPersist));
};

const setEditorShortcutCategoryDisableWhileRunning = (categoryId, disableWhileRunning) => {
    if (!SHORTCUT_CATEGORIES.includes(categoryId)) return;

    const next = readEditorShortcutsSettings();
    next._categorySettings = getEditorShortcutCategorySettings(next);
    next._categorySettings[categoryId] = {
        ...next._categorySettings[categoryId],
        disableWhileRunning: Boolean(disableWhileRunning)
    };
    writeEditorShortcutsSettings(next);
};

const setEditorShortcutEnabled = (actionId, enabled) => {
    if (!SHORTCUT_ACTIONS.includes(actionId)) return;

    const next = readEditorShortcutsSettings();
    next[actionId] = {
        ...next[actionId],
        enabled: Boolean(enabled)
    };
    writeEditorShortcutsSettings(next);
};

const setEditorShortcutBinding = (actionId, binding, replacedActions = []) => {
    if (!SHORTCUT_ACTIONS.includes(actionId)) return;

    const normalized = normalizeShortcutString(binding);
    if (!normalized && binding !== null) return;

    const next = readEditorShortcutsSettings();
    for (const id of replacedActions) {
        if (SHORTCUT_ACTIONS.includes(id) &&
            formatShortcutForDisplay(next[id].binding) === formatShortcutForDisplay(binding)) {
            next[id].binding = null;
        }
    }
    next[actionId] = {
        ...next[actionId],
        binding: normalized
    };
    writeEditorShortcutsSettings(next);
};

const isEditableShortcutTarget = target => {
    if (!target || typeof target !== 'object') return false;

    if (target.isContentEditable) return true;

    const tag = String(target.tagName || '').toUpperCase();
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;

    if (typeof target.closest === 'function' && target.closest('[contenteditable="true"]')) {
        return true;
    }

    return false;
};

const eventMatchesShortcut = (event, shortcut) => {
    const parsed = parseShortcut(shortcut);
    if (!parsed || !event) return false;

    const key = normalizeKeyToken(event.key);
    if (!key || key !== parsed.key) return false;

    const platformIsMac = isMac();
    const requiredCtrl = parsed.ctrl || (parsed.mod && !platformIsMac);
    const requiredMeta = parsed.cmd || (parsed.mod && platformIsMac);

    if (Boolean(event.ctrlKey) !== requiredCtrl) return false;
    if (Boolean(event.metaKey) !== requiredMeta) return false;
    if (Boolean(event.altKey) !== parsed.alt) return false;
    if (Boolean(event.shiftKey) !== parsed.shift) return false;

    return true;
};

const getNativeBlocklyShortcutAction = event => {
    if (!event) return null;

    const key = normalizeKeyToken(event.key);
    if (!key) return null;

    const hasCtrlOrMeta = Boolean(event.ctrlKey) || Boolean(event.metaKey);
    const hasAlt = Boolean(event.altKey);

    if (!hasCtrlOrMeta && !hasAlt) {
        if (key === 'Escape') return SHORTCUT_ACTION_WORKSPACE_HIDE_CHAFF;
        if (key === 'Backspace' || key === 'Delete') return SHORTCUT_ACTION_WORKSPACE_DELETE_SELECTED;
        return null;
    }

    if (!hasCtrlOrMeta || hasAlt) {
        return null;
    }

    if (key === 'C' && !event.shiftKey) return SHORTCUT_ACTION_WORKSPACE_COPY_SELECTED;
    if (key === 'X' && !event.shiftKey) return SHORTCUT_ACTION_WORKSPACE_CUT_SELECTED;
    if (key === 'V' && !event.shiftKey) return SHORTCUT_ACTION_WORKSPACE_PASTE;
    if (key === 'Z' && !event.shiftKey) return SHORTCUT_ACTION_WORKSPACE_UNDO;
    if ((key === 'Z' && event.shiftKey) || (key === 'Y' && !event.shiftKey)) {
        return SHORTCUT_ACTION_WORKSPACE_REDO;
    }

    return null;
};

const shouldSuppressNativeBlocklyShortcut = (event, settings) => {
    const actionId = getNativeBlocklyShortcutAction(event);
    if (!actionId) return false;

    const resolvedSettings = settings || readEditorShortcutsSettings();
    const actionSettings = resolvedSettings[actionId];
    if (!actionSettings) return false;

    // Always suppress Blockly's hardcoded native key path for managed actions.
    // If enabled, custom execution path handles it; if disabled, this keeps it off.
    return true;
};

const findMatchingShortcutAction = (event, settings, options = {}) => {
    const resolvedSettings = settings || readEditorShortcutsSettings();
    const categorySettings = getEditorShortcutCategorySettings(resolvedSettings);
    const projectRunning = Boolean(options.projectRunning);

    for (const actionId of SHORTCUT_ACTIONS) {
        const actionSettings = resolvedSettings[actionId];
        if (!actionSettings || !actionSettings.enabled) {
            continue;
        }

        const categoryId = SHORTCUT_ACTION_CATEGORY[actionId];
        if (options.blocksTabVisible === false && categoryId === SHORTCUT_CATEGORY_WORKSPACE) {
            continue;
        }
        if (projectRunning) {
            const categoryConfig = categoryId ? categorySettings[categoryId] : null;
            if (categoryConfig && categoryConfig.disableWhileRunning) {
                continue;
            }
        }

        if (eventMatchesShortcut(event, actionSettings.binding)) {
            return actionId;
        }
    }

    return null;
};

const getScratchBlocksWorkspaceContext = () => {
    if (typeof window === 'undefined' || !window.ScratchBlocks) {
        return null;
    }

    const scratchBlocks = window.ScratchBlocks;
    const workspace = scratchBlocks.mainWorkspace;
    if (!workspace) return null;

    return {
        scratchBlocks,
        workspace
    };
};

const applyExtenderAdjust = (scratchBlocks, shouldExtend) => {
    const extenderMutation = scratchBlocks && scratchBlocks.ExtenderMutation;
    if (extenderMutation && typeof extenderMutation.applyKeyboardAdjustToFocusedBlock === 'function') {
        return Boolean(extenderMutation.applyKeyboardAdjustToFocusedBlock(Boolean(shouldExtend)));
    }

    const selected = scratchBlocks && scratchBlocks.selected;
    if (!selected) return false;

    if (shouldExtend && typeof selected.handlePlus_ === 'function') {
        selected.handlePlus_();
        return true;
    }

    if (!shouldExtend && typeof selected.handleMinus_ === 'function') {
        selected.handleMinus_();
        return true;
    }

    return false;
};

const executeWorkspaceShortcutAction = actionId => {
    const context = getScratchBlocksWorkspaceContext();
    if (!context) return false;

    const {scratchBlocks, workspace} = context;

    if (actionId === SHORTCUT_ACTION_WORKSPACE_CLEAN_UP) {
        if (typeof workspace.cleanUp === 'function') {
            workspace.cleanUp();
            return true;
        }
        return false;
    }

    if (actionId === SHORTCUT_ACTION_WORKSPACE_CENTER) {
        if (typeof workspace.scrollCenter === 'function') {
            workspace.scrollCenter();
            return true;
        }
        return false;
    }

    if (actionId === SHORTCUT_ACTION_WORKSPACE_EXTEND_SELECTED) {
        return applyExtenderAdjust(scratchBlocks, true);
    }

    if (actionId === SHORTCUT_ACTION_WORKSPACE_RETRACT_SELECTED) {
        return applyExtenderAdjust(scratchBlocks, false);
    }

    if (actionId === SHORTCUT_ACTION_WORKSPACE_HIDE_CHAFF) {
        if (typeof scratchBlocks.hideChaff === 'function') {
            scratchBlocks.hideChaff();
        }
        if (scratchBlocks.DropDownDiv && typeof scratchBlocks.DropDownDiv.hide === 'function') {
            scratchBlocks.DropDownDiv.hide();
        }
        return true;
    }

    if (actionId === SHORTCUT_ACTION_WORKSPACE_DELETE_SELECTED) {
        const selected = scratchBlocks.selected;
        if (!selected || selected.workspace && selected.workspace.isFlyout) {
            return false;
        }
        if (typeof selected.isDeletable !== 'function' || !selected.isDeletable()) {
            return false;
        }
        if (typeof selected.dispose !== 'function') {
            return false;
        }

        scratchBlocks.Events.setGroup(true);
        try {
            if (typeof scratchBlocks.hideChaff === 'function') {
                scratchBlocks.hideChaff();
            }
            selected.dispose(true, true);
            return true;
        } finally {
            scratchBlocks.Events.setGroup(false);
        }
    }

    if (actionId === SHORTCUT_ACTION_WORKSPACE_COPY_SELECTED) {
        const selected = scratchBlocks.selected;
        if (!selected || typeof selected.isDeletable !== 'function' || typeof selected.isMovable !== 'function') {
            return false;
        }
        if (!selected.isDeletable() || !selected.isMovable()) {
            return false;
        }
        if (typeof scratchBlocks.copy_ !== 'function') {
            return false;
        }

        if (typeof scratchBlocks.hideChaff === 'function') {
            scratchBlocks.hideChaff();
        }
        scratchBlocks.copy_(selected);
        return true;
    }

    if (actionId === SHORTCUT_ACTION_WORKSPACE_CUT_SELECTED) {
        const selected = scratchBlocks.selected;
        if (!selected || selected.workspace && selected.workspace.isFlyout) {
            return false;
        }
        if (typeof selected.isDeletable !== 'function' || typeof selected.isMovable !== 'function') {
            return false;
        }
        if (!selected.isDeletable() || !selected.isMovable()) {
            return false;
        }
        if (typeof scratchBlocks.copy_ !== 'function' || typeof selected.dispose !== 'function') {
            return false;
        }

        scratchBlocks.Events.setGroup(true);
        try {
            if (typeof scratchBlocks.hideChaff === 'function') {
                scratchBlocks.hideChaff();
            }
            scratchBlocks.copy_(selected);
            selected.dispose(true, true);
            return true;
        } finally {
            scratchBlocks.Events.setGroup(false);
        }
    }

    if (actionId === SHORTCUT_ACTION_WORKSPACE_PASTE) {
        if (!scratchBlocks.clipboardXml_) {
            return false;
        }

        let sourceWorkspace = scratchBlocks.clipboardSource_;
        if (!sourceWorkspace) {
            return false;
        }
        if (sourceWorkspace.isFlyout) {
            sourceWorkspace = sourceWorkspace.targetWorkspace;
        }
        if (!sourceWorkspace || typeof sourceWorkspace.paste !== 'function') {
            return false;
        }

        scratchBlocks.Events.setGroup(true);
        try {
            sourceWorkspace.paste(scratchBlocks.clipboardXml_);
            return true;
        } finally {
            scratchBlocks.Events.setGroup(false);
        }
    }

    if (actionId === SHORTCUT_ACTION_WORKSPACE_UNDO || actionId === SHORTCUT_ACTION_WORKSPACE_REDO) {
        if (!workspace || typeof workspace.undo !== 'function') {
            return false;
        }
        if (typeof scratchBlocks.hideChaff === 'function') {
            scratchBlocks.hideChaff();
        }
        workspace.undo(actionId === SHORTCUT_ACTION_WORKSPACE_REDO);
        return true;
    }

    return false;
};

const runEditorShortcutAction = (actionId, handlers = {}) => {
    if (!actionId) return false;

    if (actionId === SHORTCUT_ACTION_OPEN_PROJECT_SETTINGS) {
        if (typeof handlers.openProjectSettings === 'function') {
            handlers.openProjectSettings();
            return true;
        }
        return false;
    }

    if (actionId === SHORTCUT_ACTION_OPEN_APPEARANCE_SETTINGS) {
        if (typeof handlers.openAppearanceSettings === 'function') {
            handlers.openAppearanceSettings();
            return true;
        }
        return false;
    }

    if (actionId === SHORTCUT_ACTION_OPEN_WORKSPACE_SETTINGS) {
        if (typeof handlers.openWorkspaceSettings === 'function') {
            handlers.openWorkspaceSettings();
            return true;
        }
        return false;
    }

    if (actionId === SHORTCUT_ACTION_OPEN_ADDONS_SETTINGS) {
        if (typeof handlers.openAddonsSettings === 'function') {
            handlers.openAddonsSettings();
            return true;
        }
        return false;
    }

    return executeWorkspaceShortcutAction(actionId);
};

export {
    SHORTCUT_ACTION_OPEN_PROJECT_SETTINGS,
    SHORTCUT_ACTION_OPEN_APPEARANCE_SETTINGS,
    SHORTCUT_ACTION_OPEN_WORKSPACE_SETTINGS,
    SHORTCUT_ACTION_OPEN_ADDONS_SETTINGS,
    SHORTCUT_ACTION_WORKSPACE_CLEAN_UP,
    SHORTCUT_ACTION_WORKSPACE_CENTER,
    SHORTCUT_ACTION_WORKSPACE_EXTEND_SELECTED,
    SHORTCUT_ACTION_WORKSPACE_RETRACT_SELECTED,
    SHORTCUT_ACTION_WORKSPACE_HIDE_CHAFF,
    SHORTCUT_ACTION_WORKSPACE_DELETE_SELECTED,
    SHORTCUT_ACTION_WORKSPACE_COPY_SELECTED,
    SHORTCUT_ACTION_WORKSPACE_CUT_SELECTED,
    SHORTCUT_ACTION_WORKSPACE_PASTE,
    SHORTCUT_ACTION_WORKSPACE_UNDO,
    SHORTCUT_ACTION_WORKSPACE_REDO,
    SHORTCUT_CATEGORY_NAVIGATION,
    SHORTCUT_CATEGORY_WORKSPACE,
    SHORTCUT_CATEGORY_ADDONS,
    findMatchingShortcutAction,
    formatShortcutForDisplay,
    getEditorShortcutCategorySettings,
    getDefaultEditorShortcutBinding,
    isEditableShortcutTarget,
    shouldSuppressNativeBlocklyShortcut,
    readEditorShortcutsSettings,
    runEditorShortcutAction,
    setEditorShortcutCategoryDisableWhileRunning,
    setEditorShortcutBinding,
    setEditorShortcutEnabled,
    shortcutFromKeyboardEvent
};
