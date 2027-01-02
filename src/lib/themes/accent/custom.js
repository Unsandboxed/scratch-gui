const defaultColor = '#5273bd';
const isHexColor = value => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);

const effects = {
    'menu-bar-foreground': 'var(--menu-bar-foreground)',
    'menu-icon-filter': 'var(--menu-icon-filter)'
};

const getGuiColors = (color, gui) => {
    const rgb = color.slice(1).match(/../g).map(pair => parseInt(pair, 16));
    const linear = rgb.map(channel => {
        const s = channel / 255;
        return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    const luminance = linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
    const useBlack = (luminance + 0.05) / 0.05 >= 1.05 / (luminance + 0.05);
    const foreground = useBlack ? '#000000' : '#ffffff';
    return {
        'looks-secondary': color,
        'looks-secondary-dark': `rgb(${rgb.map(channel => Math.round(channel * 0.8)).join(', ')})`,
        'accent-foreground': foreground,
        ...(gui === 'dark' ? {} : {
            'menu-bar-foreground': foreground,
            'ui-modal-header-foreground': foreground,
            'menu-icon-filter': useBlack ? 'brightness(0)' : 'none'
        }),
        'looks-transparent': `rgba(${rgb.join(', ')}, 0.35)`,
        'looks-light-transparent': `rgba(${rgb.join(', ')}, 0.15)`
    };
};

export {defaultColor, isHexColor, getGuiColors, effects};
