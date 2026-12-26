const LIGHT_GUI_COLORS = {
	// Core app surfaces
	'ui-primary': '#dbe5ee',
	'ui-secondary': '#d2dee9',
	'ui-tertiary': '#c4d2df',

	// Overlays and dialogs
	'ui-modal-overlay': 'rgba(32, 53, 71, 0.22)',
	'ui-modal-background': '#f2f6fa',
	'ui-modal-foreground': '#263746',

	// Content panes and inputs
	'assets-background': '#dce7f0',
	'input-background': '#f7fafd',
	'popover-background': '#f1f6fb',

	// General chrome and accents
	'shadow': 'rgba(24, 42, 58, 0.2)',
	'badge-background': '#dce8f3',
	'badge-border': '#b6c8d8',
	'fullscreen-background': '#d5e0ea',
	'fullscreen-accent': '#c8d6e3',
	'page-background': '#d5e0ea',
	'page-foreground': '#203445',
	'project-title-hover': 'rgba(14, 29, 42, 0.14)',

	// Menu bar
	'menu-bar-background': 'var(--looks-secondary)',
	'menu-bar-background-image': 'none',
	'menu-bar-foreground': '#edf4fa'
};

const DARK_GUI_COLORS = {
	// Core app surfaces
	'ui-primary': '#22313d',
	'ui-secondary': '#1f2d38',
	'ui-tertiary': '#2a3b49',
	'ui-white': '#18242e',
	'ui-white-dim': 'rgba(236, 244, 251, 0.68)',
	'ui-white-transparent': 'rgba(236, 244, 251, 0.2)',
	'ui-transparent': 'rgba(236, 244, 251, 0)',
	'ui-black-transparent': 'rgba(236, 244, 251, 0.18)',

	// Overlays and dialogs
	'ui-modal-overlay': 'rgba(8, 15, 24, 0.62)',
	'ui-modal-background': '#1b2732',
	'ui-modal-foreground': '#eaf1f7',

	// Content panes and inputs
	'assets-background': '#18242e',
	'input-background': '#253542',
	'popover-background': '#1f2f3b',

	// General chrome and accents
	'shadow': 'rgba(0, 0, 0, 0.46)',
	'badge-background': '#2a3d4c',
	'badge-border': '#496379',
	'fullscreen-background': '#22313d',
	'fullscreen-accent': '#2c3f4f',
	'page-background': '#22313d',
	'page-foreground': '#eff6fc',
	'project-title-hover': 'rgba(255, 255, 255, 0.18)',

	// Menu bar
	'menu-bar-background': '#2b3e4d',
	'menu-bar-background-image': 'none',
	'menu-bar-foreground': '#edf4fa'
};

const guiColors = {
	light: LIGHT_GUI_COLORS,
	dark: DARK_GUI_COLORS
};

const LIGHT_EFFECTS = {
	// Global motion and layout rhythm
	'ui-motion-duration': '0.16s',
	'ui-motion-ease': 'cubic-bezier(0.2, 0.8, 0.2, 1)',
	'ui-hover-translate-y': '0px',
	'ui-hover-scale': '1',
	'ui-tab-radius': '0.5rem',
	'ui-panel-radius': '0.8rem',
	'ui-stage-radius': '0.9rem',
	'ui-control-radius': '0.42rem',

	// Tabs
	'tab-align': 'center',
	'tab-gap': '0.3rem',
	'tab-list-inset': '0.3rem',
	'tab-overlap': '0',
	'tab-height': '78%',
	'tab-selected-height': '78%',
	'tab-padding': '0 0.9rem',
	'tab-background-color': '#c8d5e1',
	'tab-hover-background-color': '#d2dde8',
	'tab-selected-background-color': '#e4ecf3',
	'tab-active-background-color': '#cdd9e4',
	'tab-active-background-image': 'none',
	'tab-active-shadow': 'inset 0 0 0 1px rgba(32, 52, 69, 0.18)',
	'tab-active-translate-y': '1px',
	'tab-unselected-foreground': '#466176',
	'tab-selected-foreground': '#203445',

	// Shared control buttons
	'control-idle-background': '#c2d1dc',
	'control-idle-border': 'rgba(32, 52, 69, 0.18)',
	'control-hover-background': '#cedae4',
	'control-active-background': '#c2d1dc',

	// Base theme plumbing
	'body-background-image': 'none',
	'body-blend-mode': 'normal',
	'tab-background-image': 'none',
	'tab-shadow': 'none',
	'tab-text-shadow': 'none',
	'tab-hover-background-image': 'none',
	'tab-selected-background-image': 'none',
	'tab-selected-shadow': 'inset 0 0 0 1px rgba(32, 52, 69, 0.14)',

	// Menus
	'menu-bar-foreground': '#edf4fa',
	'menu-icon-filter': 'none',
	'menu-popup-border': 'rgba(255, 255, 255, 0.2)',
	'menu-popup-background': 'var(--menu-bar-background)',
	'menu-popup-shadow': '0 8px 18px rgba(15, 31, 43, 0.24)',
	'menu-radius': '0.55rem',
	'submenu-radius': '0.55rem',
	'menu-padding': '0.15rem 0',
	'menu-item-margin': '0.1rem 0.15rem',
	'menu-item-radius': '0.38rem',
	'menu-backdrop-filter': 'none',
	'menu-shadow': 'none',
	'menu-border': 'transparent',
	'menu-item-hover-background': 'rgba(255, 255, 255, 0.14)',
	'menu-section-border': 'rgba(255, 255, 255, 0.2)',
	'menu-scrollbar-thumb': 'rgba(255, 255, 255, 0.76)',
	'menu-item-text-shadow': 'none',
	'menu-surface-image': 'none',

	// Panels and stage chrome
	'panel-background-image': 'none',
	'panel-backdrop-filter': 'none',
	'panel-shadow': 'none',
	'panel-border': 'rgba(40, 61, 79, 0.2)',
	'panel-highlight': 'transparent',
	'stage-background-image': 'none',
	'stage-shadow': 'none',
	'stage-header-background': '#4f6577',
	'stage-header-border': 'transparent',
	'stage-button-background-image': 'none',
	'stage-button-border': 'transparent',
	'stage-button-backdrop-filter': 'none',
	'stage-control-group-border': '0 solid transparent',
	'stage-control-group-backdrop-filter': 'none',
	'stage-button-shadow': 'none',
	'workspace-background-image': 'none',
	'workspace-background-size': 'auto',
	'workspace-inset-shadow': 'none',
	'workspace-dot-opacity': '0',

	// Cards and popovers
	'sprite-card-hover-background': '#f5f9fd',
	'sprite-card-selected-background': '#edf4fa',
	'sprite-card-highlight': 'transparent',
	'sprite-card-glow': 'none',
	'popover-background-image': 'none',
	'popover-backdrop-filter': 'none'
};

const DARK_EFFECTS = {
	// Global motion and layout rhythm
	'ui-motion-duration': '0.16s',
	'ui-motion-ease': 'cubic-bezier(0.2, 0.8, 0.2, 1)',
	'ui-hover-translate-y': '0px',
	'ui-hover-scale': '1',
	'ui-tab-radius': '0.5rem',
	'ui-panel-radius': '0.8rem',
	'ui-stage-radius': '0.9rem',
	'ui-control-radius': '0.42rem',

	// Tabs
	'tab-align': 'center',
	'tab-gap': '0.3rem',
	'tab-list-inset': '0.3rem',
	'tab-overlap': '0',
	'tab-height': '78%',
	'tab-selected-height': '78%',
	'tab-padding': '0 0.9rem',
	'tab-background-color': '#314656',
	'tab-hover-background-color': '#3a5163',
	'tab-selected-background-color': '#18242e',
	'tab-active-background-color': '#243441',
	'tab-active-background-image': 'none',
	'tab-active-shadow': 'inset 0 0 0 1px rgba(237, 244, 250, 0.18)',
	'tab-active-translate-y': '1px',
	'tab-unselected-foreground': '#a5b9c8',
	'tab-selected-foreground': '#edf4fa',

	// Shared control buttons
	'control-idle-background': '#2a3b49',
	'control-idle-border': 'rgba(236, 244, 251, 0.18)',
	'control-hover-background': '#3a5163',
	'control-active-background': '#314656',

	// Base theme plumbing
	'body-background-image': 'none',
	'body-blend-mode': 'normal',
	'tab-background-image': 'none',
	'tab-shadow': 'none',
	'tab-text-shadow': 'none',
	'tab-hover-background-image': 'none',
	'tab-selected-background-image': 'none',
	'tab-selected-shadow': 'inset 0 0 0 1px rgba(237, 244, 250, 0.14)',

	// Menus
	'menu-bar-foreground': '#edf4fa',
	'menu-icon-filter': 'none',
	'menu-popup-border': 'rgba(255, 255, 255, 0.12)',
	'menu-popup-background': 'var(--menu-bar-background)',
	'menu-popup-shadow': '0 10px 22px rgba(0, 0, 0, 0.45)',
	'menu-radius': '0.55rem',
	'submenu-radius': '0.55rem',
	'menu-padding': '0.15rem 0',
	'menu-item-margin': '0.1rem 0.15rem',
	'menu-item-radius': '0.38rem',
	'menu-backdrop-filter': 'none',
	'menu-shadow': 'none',
	'menu-border': 'transparent',
	'menu-item-hover-background': 'rgba(255, 255, 255, 0.1)',
	'menu-section-border': 'rgba(255, 255, 255, 0.14)',
	'menu-scrollbar-thumb': '#88a3b8',
	'menu-item-text-shadow': 'none',
	'menu-surface-image': 'none',

	// Panels and stage chrome
	'panel-background-image': 'none',
	'panel-backdrop-filter': 'none',
	'panel-shadow': 'none',
	'panel-border': 'rgba(255, 255, 255, 0.12)',
	'panel-highlight': 'transparent',
	'stage-background-image': 'none',
	'stage-shadow': 'none',
	'stage-header-background': '#2b3e4d',
	'stage-header-border': 'transparent',
	'stage-button-background-image': 'none',
	'stage-button-border': 'transparent',
	'stage-button-backdrop-filter': 'none',
	'stage-control-group-border': '0 solid transparent',
	'stage-control-group-backdrop-filter': 'none',
	'stage-button-shadow': 'none',
	'workspace-background-image': 'none',
	'workspace-background-size': 'auto',
	'workspace-inset-shadow': 'none',
	'workspace-dot-opacity': '0',

	// Cards and popovers
	'sprite-card-hover-background': '#3f5668',
	'sprite-card-selected-background': '#4a6477',
	'sprite-card-highlight': 'transparent',
	'sprite-card-glow': 'none',
	'popover-background-image': 'none',
	'popover-backdrop-filter': 'none'
};

const effects = {
	light: LIGHT_EFFECTS,
	dark: DARK_EFFECTS
};

const LIGHT_BLOCK_COLORS = {
	// Blockly surfaces and chrome
	workspace: '#f1f6fb',
	flyout: '#f8fbfe',
	toolbox: '#c7d3df',
	toolboxSelected: '#becdd9',
	toolboxHover: '#8ea3b5',
	toolboxText: '#223747',
	blackText: '#223747',
	flyoutLabelColor: '#324a5d',

	// Scrollbars and grids
	gridColor: '#cfdae5',
	scrollbar: '#a7bacb',
	scrollbarHover: '#8ea5b9',

	// Menus and reports
	contextMenuBackground: '#eef4fa',
	contextMenuBorder: '#97aec1',
	contextMenuForeground: '#223747',
	contextMenuActiveBackground: '#c2d4e2',
	valueReportBackground: '#f7fbff',
	valueReportBorder: '#9cb3c6',
	valueReportForeground: '#223747',
	textField: '#f7fbff',
	textFieldText: '#223747',
	menuHover: 'rgba(34, 55, 71, 0.16)'
};

const DARK_BLOCK_COLORS = {
	// Blockly surfaces and chrome
	workspace: '#18242e',
	flyout: '#1f2e3a',
	toolbox: '#253745',
	toolboxSelected: '#2c4050',
	toolboxHover: '#526d82',
	toolboxText: '#e4edf4',
	blackText: '#e4edf4',
	flyoutLabelColor: '#cbdae7',

	// Scrollbars and grids
	gridColor: '#3f5769',
	scrollbar: '#587286',
	scrollbarHover: '#66839a',

	// Menus and reports
	contextMenuBackground: '#263847',
	contextMenuBorder: '#6b879d',
	contextMenuForeground: '#edf4fa',
	contextMenuActiveBackground: '#3a5163',
	valueReportBackground: '#2a3b49',
	valueReportBorder: '#5f7b91',
	valueReportForeground: '#edf4fa',
	textField: '#f7fbff',
	textFieldText: '#223747',
	menuHover: 'rgba(228, 237, 244, 0.14)'
};

const blockColors = {
	light: LIGHT_BLOCK_COLORS,
	dark: DARK_BLOCK_COLORS
};

export {
	guiColors,
	effects,
	blockColors
};
