const guiColors = {
    'motion-primary': '#5bcefa',
    'motion-primary-transparent': '#5bcefad9',
    'motion-tertiary': '#4aa6cb',

    'looks-secondary': '#5bcefa',
    'looks-transparent': '#5bcefa59',
    'looks-light-transparent': '#5bcefa26',
    'looks-secondary-dark': '#3eaed8',

    'extensions-primary': '#f5a9b8',
    'extensions-tertiary': '#d98295',
    'extensions-transparent': '#f5a9b859',
    'extensions-light': '#fbe2e8',

    'drop-highlight': '#9fe3ff',

    // eslint-disable-next-line max-len
    'menu-bar-background-image': 'linear-gradient(90deg, rgba(91, 206, 250, 0.82) 0%, rgba(157, 219, 245, 0.82) 18%, rgba(245, 169, 184, 0.82) 36%, rgba(255, 255, 255, 0.86) 50%, rgba(245, 169, 184, 0.82) 64%, rgba(157, 219, 245, 0.82) 82%, rgba(91, 206, 250, 0.82) 100%)'
};

const blockColors = {
    checkboxActiveBackground: '#5bcefa',
    checkboxActiveBorder: '#3eaed8'
};

const effects = {
    light: {
        'stage-size-icon-filter': 'brightness(0) invert(34%)',
        'stage-size-selected-icon-filter': 'brightness(0.48)',
        // eslint-disable-next-line max-len
        'menu-surface-image': 'linear-gradient(180deg, rgba(91, 206, 250, 0.16) 0%, rgba(245, 169, 184, 0.14) 52%, rgba(255, 255, 255, 0) 100%)',
        // eslint-disable-next-line max-len
        'panel-background-image': 'linear-gradient(160deg, rgba(91, 206, 250, 0.14) 0%, rgba(245, 169, 184, 0.12) 46%, rgba(255, 255, 255, 0.08) 100%)',
        // eslint-disable-next-line max-len
        'workspace-background-image': 'linear-gradient(180deg, rgba(91, 206, 250, 0.12) 0%, rgba(245, 169, 184, 0.1) 45%, rgba(255, 255, 255, 0.05) 100%), radial-gradient(circle at 1px 1px, rgba(91, 206, 250, 0.24) 1px, transparent 0)',
        'workspace-background-size': 'auto, 14px 14px',
        // eslint-disable-next-line max-len
        'stage-background-image': 'linear-gradient(180deg, rgba(255, 255, 255, 0.95) 0%, rgba(245, 169, 184, 0.14) 55%, rgba(91, 206, 250, 0.16) 100%)',
        // eslint-disable-next-line max-len
        'popover-background-image': 'linear-gradient(170deg, rgba(255, 255, 255, 0.96) 0%, rgba(157, 219, 245, 0.2) 52%, rgba(245, 169, 184, 0.18) 100%)',
        // eslint-disable-next-line max-len
        'workspace-inset-shadow': 'inset 0 0 0 1px rgba(157, 219, 245, 0.22), inset 0 0 56px rgba(245, 169, 184, 0.12)',
        'panel-backdrop-filter': 'saturate(1.15)',
        'sprite-card-selected-background': 'rgba(157, 219, 245, 0.2)'
    },
    dark: {
        // eslint-disable-next-line max-len
        'menu-surface-image': 'linear-gradient(180deg, rgba(91, 206, 250, 0.14) 0%, rgba(245, 169, 184, 0.12) 62%, rgba(15, 23, 42, 0) 100%)',
        // eslint-disable-next-line max-len
        'panel-background-image': 'linear-gradient(160deg, rgba(91, 206, 250, 0.12) 0%, rgba(245, 169, 184, 0.1) 40%, rgba(12, 20, 35, 0.36) 100%)',
        // eslint-disable-next-line max-len
        'workspace-background-image': 'linear-gradient(180deg, rgba(91, 206, 250, 0.09) 0%, rgba(245, 169, 184, 0.09) 48%, rgba(7, 13, 25, 0.68) 100%), radial-gradient(circle at 1px 1px, rgba(245, 169, 184, 0.18) 1px, transparent 0)',
        'workspace-background-size': 'auto, 14px 14px',
        // eslint-disable-next-line max-len
        'stage-background-image': 'linear-gradient(180deg, rgba(18, 30, 46, 0.9) 0%, rgba(40, 32, 54, 0.88) 58%, rgba(91, 206, 250, 0.16) 100%)',
        // eslint-disable-next-line max-len
        'popover-background-image': 'linear-gradient(170deg, rgba(14, 23, 39, 0.96) 0%, rgba(91, 206, 250, 0.18) 54%, rgba(245, 169, 184, 0.16) 100%)',
        // eslint-disable-next-line max-len
        'workspace-inset-shadow': 'inset 0 0 0 1px rgba(91, 206, 250, 0.2), inset 0 0 56px rgba(245, 169, 184, 0.12)',
        'panel-backdrop-filter': 'saturate(1.2)',
        'sprite-card-selected-background': 'rgba(91, 206, 250, 0.18)'
    }
};

export {
    guiColors,
    blockColors,
    effects
};
