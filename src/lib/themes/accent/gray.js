const guiColors = {
    'motion-primary': '#66757f',
    'motion-primary-transparent': '#667580e6',
    'motion-tertiary': '#4a5a65',

    'looks-secondary': '#66757f',
    'looks-transparent': '#66758059',
    'looks-light-transparent': '#66758026',
    'looks-secondary-dark': 'hsla(204, 8%, 35%, 1)',

    'extensions-primary': 'hsla(205, 22%, 65%, 1)',
    'extensions-tertiary': 'hsla(203, 16%, 22%, 1)',
    'extensions-transparent': 'hsla(204, 19%, 67%, 0.35)',
    'extensions-light': 'hsla(203, 16%, 84%, 1)',

    'drop-highlight': '#8ea3b2'
};

const blockColors = {
    checkboxActiveBackground: '#66757f',
    checkboxActiveBorder: '#4a5a65'
};

// Per-style accent colors for the "Default" accent in non-Classic themes.
// Each entry overrides the standard gray accent to complement that style's aesthetic.
const STYLE_GUI_COLORS = {
    modern: {
        'motion-primary': '#4878a0',
        'motion-primary-transparent': '#4878a0e6',
        'motion-tertiary': '#2e5a7e',
        'looks-secondary': '#4878a0',
        'looks-transparent': '#4878a059',
        'looks-light-transparent': '#4878a026',
        'looks-secondary-dark': 'hsla(207, 37%, 32%, 1)',
        'extensions-primary': 'hsla(207, 37%, 54%, 1)',
        'extensions-tertiary': 'hsla(207, 37%, 22%, 1)',
        'extensions-transparent': 'hsla(207, 37%, 54%, 0.35)',
        'extensions-light': 'hsla(207, 37%, 84%, 1)',
        'drop-highlight': '#8ab5d4'
    }
};

export {
    guiColors,
    blockColors,
    STYLE_GUI_COLORS
};
