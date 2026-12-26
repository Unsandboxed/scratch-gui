const guiColors = {
    'motion-primary': '#ff5a7a',
    'motion-primary-transparent': 'rgba(255, 90, 122, 0.88)',
    'motion-tertiary': '#d14668',

    'looks-secondary': '#8f5dff',
    'looks-transparent': 'rgba(143, 93, 255, 0.36)',
    'looks-light-transparent': 'rgba(143, 93, 255, 0.16)',
    'looks-secondary-dark': '#6f45cf',

    'extensions-primary': '#2fc9e2',
    'extensions-tertiary': '#1f8ca6',
    'extensions-transparent': 'rgba(47, 201, 226, 0.35)',
    'extensions-light': '#c9f5fb',

    'drop-highlight': '#ffd06c',

    'menu-bar-background-image': 'linear-gradient(90deg, rgba(255, 0, 0, 0.75) 0%, rgba(255, 154, 0, 0.75) 10%, rgba(208, 222, 33, 0.75) 20%, rgba(79, 220, 74, 0.75) 30%, rgba(63, 218, 216, 0.75) 40%, rgba(47, 201, 226, 0.75) 50%, rgba(28, 127, 238, 0.75) 60%, rgba(95, 21, 242, 0.75) 70%, rgba(186, 12, 248, 0.75) 80%, rgba(251, 7, 217, 0.75) 90%, rgba(255, 0, 0, 0.75) 100%)'
};

const blockColors = {
    checkboxActiveBackground: '#8f5dff',
    checkboxActiveBorder: '#6f45cf'
};

const effects = {
    light: {
        // eslint-disable-next-line max-len
        'menu-surface-image': 'linear-gradient(180deg, rgba(255, 0, 0, 0.12) 0%, rgba(255, 154, 0, 0.1) 18%, rgba(208, 222, 33, 0.1) 34%, rgba(79, 220, 74, 0.1) 50%, rgba(63, 218, 216, 0.1) 66%, rgba(28, 127, 238, 0.12) 82%, rgba(186, 12, 248, 0.12) 100%)',
        // eslint-disable-next-line max-len
        'panel-background-image': 'linear-gradient(150deg, rgba(255, 0, 0, 0.09) 0%, rgba(208, 222, 33, 0.08) 30%, rgba(63, 218, 216, 0.09) 64%, rgba(186, 12, 248, 0.1) 100%)',
        // eslint-disable-next-line max-len
        'workspace-background-image': 'linear-gradient(180deg, rgba(255, 0, 0, 0.07) 0%, rgba(79, 220, 74, 0.07) 40%, rgba(28, 127, 238, 0.08) 70%, rgba(186, 12, 248, 0.09) 100%), radial-gradient(circle at 1px 1px, rgba(255, 154, 0, 0.2) 1px, transparent 0)',
        'workspace-background-size': 'auto, 16px 16px',
        // eslint-disable-next-line max-len
        'stage-background-image': 'linear-gradient(180deg, rgba(255, 255, 255, 0.96) 0%, rgba(255, 154, 0, 0.12) 22%, rgba(79, 220, 74, 0.12) 54%, rgba(28, 127, 238, 0.14) 78%, rgba(186, 12, 248, 0.14) 100%)',
        // eslint-disable-next-line max-len
        'popover-background-image': 'linear-gradient(155deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 154, 0, 0.17) 30%, rgba(63, 218, 216, 0.16) 66%, rgba(186, 12, 248, 0.18) 100%)',
        // eslint-disable-next-line max-len
        'workspace-inset-shadow': 'inset 0 0 0 1px rgba(255, 154, 0, 0.2), inset 0 0 56px rgba(186, 12, 248, 0.12)',
        'panel-backdrop-filter': 'saturate(1.28)',
        'sprite-card-selected-background': 'rgba(79, 220, 74, 0.18)'
    },
    dark: {
        // eslint-disable-next-line max-len
        'menu-surface-image': 'linear-gradient(180deg, rgba(255, 0, 0, 0.09) 0%, rgba(255, 154, 0, 0.09) 18%, rgba(208, 222, 33, 0.08) 34%, rgba(79, 220, 74, 0.08) 50%, rgba(63, 218, 216, 0.08) 66%, rgba(28, 127, 238, 0.1) 82%, rgba(186, 12, 248, 0.11) 100%)',
        // eslint-disable-next-line max-len
        'panel-background-image': 'linear-gradient(150deg, rgba(255, 0, 0, 0.07) 0%, rgba(208, 222, 33, 0.06) 30%, rgba(63, 218, 216, 0.08) 64%, rgba(186, 12, 248, 0.1) 100%)',
        // eslint-disable-next-line max-len
        'workspace-background-image': 'linear-gradient(180deg, rgba(255, 0, 0, 0.06) 0%, rgba(79, 220, 74, 0.06) 42%, rgba(28, 127, 238, 0.08) 70%, rgba(186, 12, 248, 0.1) 100%), radial-gradient(circle at 1px 1px, rgba(95, 21, 242, 0.22) 1px, transparent 0)',
        'workspace-background-size': 'auto, 16px 16px',
        // eslint-disable-next-line max-len
        'stage-background-image': 'linear-gradient(180deg, rgba(18, 25, 38, 0.94) 0%, rgba(34, 34, 56, 0.9) 55%, rgba(186, 12, 248, 0.12) 100%)',
        // eslint-disable-next-line max-len
        'popover-background-image': 'linear-gradient(155deg, rgba(15, 22, 36, 0.96) 0%, rgba(255, 154, 0, 0.14) 30%, rgba(63, 218, 216, 0.14) 66%, rgba(186, 12, 248, 0.18) 100%)',
        // eslint-disable-next-line max-len
        'workspace-inset-shadow': 'inset 0 0 0 1px rgba(255, 154, 0, 0.18), inset 0 0 56px rgba(186, 12, 248, 0.14)',
        'panel-backdrop-filter': 'saturate(1.34)',
        'sprite-card-selected-background': 'rgba(63, 218, 216, 0.18)'
    }
};

export {
    guiColors,
    blockColors,
    effects
};
