const guiColors = {
    light: {},
    dark: {}
};

const EFFECTS = {
    'ui-motion-duration': '0.15s',
    'ui-motion-ease': 'ease-out',
    'ui-hover-translate-y': '0px',
    'ui-hover-scale': '1',
    'ui-tab-radius': '1rem 1rem 0 0',
    'ui-panel-radius': '0.5rem',
    'ui-stage-radius': '0.5rem',
    'ui-control-radius': '0.25rem',
    'body-background-image': 'none',
    'body-blend-mode': 'normal',
    'tab-background-image': 'none',
    'tab-shadow': 'inset 0 1px 0 var(--theme-panel-highlight, transparent)',
    'tab-text-shadow': 'none',
    'tab-hover-background-image': 'none',
    'tab-selected-background-image': 'none',
    'tab-selected-shadow': 'none',
    'menu-bar-foreground': 'var(--menu-bar-foreground)',
    'menu-icon-filter': 'none',
    'menu-popup-border': 'var(--ui-black-transparent)',
    'menu-popup-background': 'var(--menu-bar-background)',
    'menu-popup-shadow': '0 8px 8px 0 var(--shadow)',
    'menu-radius': '0 0 8px 8px',
    'submenu-radius': '8px',
    'menu-padding': '0',
    'menu-item-margin': '0',
    'menu-item-radius': '0',
    'menu-backdrop-filter': 'none',
    'menu-shadow': 'none',
    'menu-border': 'transparent',
    'menu-item-hover-background': 'var(--ui-black-transparent)',
    'menu-section-border': 'var(--ui-black-transparent)',
    'menu-scrollbar-thumb': 'var(--menu-bar-foreground)',
    'menu-item-text-shadow': 'none',
    'menu-surface-image': 'none',
    'panel-background-image': 'none',
    'panel-backdrop-filter': 'none',
    'panel-shadow': 'none',
    'panel-border': 'var(--ui-black-transparent)',
    'panel-highlight': 'transparent',
    'stage-background-image': 'none',
    'stage-shadow': 'none',
    'stage-header-background': 'var(--fullscreen-accent)',
    'stage-header-border': 'transparent',
    'stage-button-background-image': 'none',
    'stage-button-border': 'var(--ui-black-transparent)',
    'stage-button-backdrop-filter': 'none',
    'stage-control-group-border': '0 solid transparent',
    'stage-control-group-backdrop-filter': 'none',
    'stage-button-shadow': 'none',
    'workspace-background-image': 'none',
    'workspace-background-size': 'auto',
    'workspace-inset-shadow': 'none',
    'workspace-dot-opacity': '1',
    'sprite-card-hover-background': 'var(--ui-white)',
    'sprite-card-selected-background': 'var(--ui-white)',
    'sprite-card-highlight': 'transparent',
    'sprite-card-glow': 'none',
    'popover-background-image': 'none',
    'popover-backdrop-filter': 'none'
};

const effects = {
    light: EFFECTS,
    dark: EFFECTS
};

export {
    guiColors,
    effects
};
