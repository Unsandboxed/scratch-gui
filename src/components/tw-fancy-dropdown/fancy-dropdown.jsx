import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
import {createPortal} from 'react-dom';
import styles from './fancy-dropdown.css';

const ARROW_SIZE = 16;
const ARROW_PADDING = 12;
const PADDING_Y = 20;
const ANIMATION_MS = 250;
const BLOCKLY_DROPDOWN_ARROW_SRC = '/static/blocks-media/default/dropdown-arrow.svg';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const FancyDropdown = ({
    value,
    options,
    onChange,
    className,
    ariaLabel
}) => {
    const triggerRef = React.useRef(null);
    const menuRef = React.useRef(null);
    const closeTimerRef = React.useRef(null);

    const [mounted, setMounted] = React.useState(false);
    const [open, setOpen] = React.useState(false);
    const [highlightedIndex, setHighlightedIndex] = React.useState(0);
    const [layout, setLayout] = React.useState({
        left: 0,
        top: 0,
        translateY: PADDING_Y,
        arrowLeft: ARROW_PADDING,
        arrowAtTop: true,
        width: 0
    });

    const selectedIndex = Math.max(0, options.findIndex(option => option.value === value));
    const selectedOption = options[selectedIndex] || options[0] || {label: ''};

    const finishClose = React.useCallback(() => {
        setOpen(false);
        if (closeTimerRef.current) {
            window.clearTimeout(closeTimerRef.current);
        }
        closeTimerRef.current = window.setTimeout(() => {
            setMounted(false);
        }, ANIMATION_MS);
    }, []);

    const openMenu = React.useCallback(() => {
        if (!options.length) return;
        if (closeTimerRef.current) {
            window.clearTimeout(closeTimerRef.current);
        }
        setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : 0);
        setMounted(true);
        requestAnimationFrame(() => {
            setOpen(true);
        });
    }, [options.length, selectedIndex]);

    React.useEffect(() => {
        if (!mounted) return undefined;
        const handlePointerDown = event => {
            const trigger = triggerRef.current;
            const menu = menuRef.current;
            if (!trigger || !menu) return;
            if (trigger.contains(event.target) || menu.contains(event.target)) return;
            finishClose();
        };
        const handleResize = () => {
            finishClose();
        };
        document.addEventListener('mousedown', handlePointerDown);
        window.addEventListener('resize', handleResize);
        window.addEventListener('scroll', handleResize, true);
        return () => {
            document.removeEventListener('mousedown', handlePointerDown);
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('scroll', handleResize, true);
        };
    }, [mounted, finishClose]);

    React.useLayoutEffect(() => {
        if (!mounted) return;
        const trigger = triggerRef.current;
        const menu = menuRef.current;
        if (!trigger || !menu) return;

        const triggerRect = trigger.getBoundingClientRect();
        const menuRect = menu.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        const width = Math.max(triggerRect.width, menuRect.width, 180);

        const canRenderAbove = triggerRect.top - PADDING_Y - menuRect.height >= 0;
        const shouldRenderAbove = !canRenderAbove ? false :
            triggerRect.bottom + PADDING_Y + menuRect.height > viewportHeight;

        const arrowAtTop = !shouldRenderAbove;

        const anchorX = triggerRect.left + (triggerRect.width / 2);
        const finalLeft = clamp(
            anchorX - (width / 2),
            0,
            Math.max(0, viewportWidth - width)
        );
        const anchorInMenu = anchorX - finalLeft;
        const arrowLeft = clamp(anchorInMenu - (ARROW_SIZE / 2), ARROW_PADDING, width - ARROW_PADDING - ARROW_SIZE);

        const baseTop = arrowAtTop ? triggerRect.bottom : triggerRect.top - menuRect.height;
        const translateY = arrowAtTop ? PADDING_Y : -PADDING_Y;

        setLayout({
            left: finalLeft,
            top: baseTop,
            translateY,
            arrowLeft,
            arrowAtTop,
            width
        });
    }, [mounted, options.length]);

    React.useEffect(() => () => {
        if (closeTimerRef.current) {
            window.clearTimeout(closeTimerRef.current);
        }
    }, []);

    const chooseValue = React.useCallback(nextValue => {
        onChange({
            target: {
                value: nextValue
            }
        });
        finishClose();
    }, [finishClose, onChange]);

    const moveHighlight = direction => {
        if (!options.length) return;
        const step = direction > 0 ? 1 : -1;
        let index = highlightedIndex;
        for (let i = 0; i < options.length; i++) {
            index = (index + step + options.length) % options.length;
            if (!options[index].disabled) {
                setHighlightedIndex(index);
                return;
            }
        }
    };

    const handleTriggerKeyDown = event => {
        if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            if (!mounted) openMenu();
            return;
        }
        if (event.key === 'ArrowUp') {
            event.preventDefault();
            if (!mounted) openMenu();
        }
    };

    const handleMenuKeyDown = event => {
        if (event.key === 'Escape') {
            event.preventDefault();
            finishClose();
            if (triggerRef.current) triggerRef.current.focus();
            return;
        }
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            moveHighlight(1);
            return;
        }
        if (event.key === 'ArrowUp') {
            event.preventDefault();
            moveHighlight(-1);
            return;
        }
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            const candidate = options[highlightedIndex];
            if (candidate && !candidate.disabled) {
                chooseValue(candidate.value);
            }
            return;
        }
        if (event.key === 'Tab') {
            finishClose();
        }
    };

    React.useEffect(() => {
        if (!mounted) return;
        if (menuRef.current) {
            menuRef.current.focus();
        }
    }, [mounted]);

    return (
        <React.Fragment>
            <button
                type="button"
                className={classNames(className, styles.trigger)}
                ref={triggerRef}
                onClick={() => {
                    if (mounted) {
                        finishClose();
                        return;
                    }
                    openMenu();
                }}
                onKeyDown={handleTriggerKeyDown}
                aria-haspopup="listbox"
                aria-expanded={mounted}
                aria-label={ariaLabel}
            >
                <span>{selectedOption.label}</span>
                <img
                    className={styles.caretImage}
                    src={BLOCKLY_DROPDOWN_ARROW_SRC}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                />
            </button>
            {mounted && createPortal(
                <div
                    className={classNames(styles.layer, {[styles.open]: open})}
                    style={{
                        left: `${layout.left}px`,
                        top: `${layout.top}px`,
                        width: `${layout.width}px`,
                        transform: `translateY(${open ? layout.translateY : 0}px)`
                    }}
                >
                    <div className={styles.panel}>
                        <div
                            className={classNames(
                                styles.arrow,
                                layout.arrowAtTop ? styles.arrowTop : styles.arrowBottom
                            )}
                            style={{left: `${layout.arrowLeft}px`}}
                        />
                        <div
                            className={styles.content}
                            role="listbox"
                            ref={menuRef}
                            tabIndex="-1"
                            onKeyDown={handleMenuKeyDown}
                        >
                            {options.map((option, index) => (
                                <div
                                    key={option.value}
                                    role="option"
                                    aria-selected={option.value === value}
                                    className={classNames(styles.menuItem, {
                                        [styles.selected]: option.value === value,
                                        [styles.highlight]: index === highlightedIndex,
                                        [styles.disabled]: option.disabled
                                    })}
                                    onMouseEnter={() => {
                                        if (!option.disabled) {
                                            setHighlightedIndex(index);
                                        }
                                    }}
                                    onMouseDown={event => {
                                        event.preventDefault();
                                    }}
                                    onClick={() => {
                                        if (option.disabled) return;
                                        chooseValue(option.value);
                                    }}
                                >
                                    {option.label}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </React.Fragment>
    );
};

FancyDropdown.propTypes = {
    value: PropTypes.string.isRequired,
    options: PropTypes.arrayOf(PropTypes.shape({
        value: PropTypes.string.isRequired,
        label: PropTypes.node.isRequired,
        disabled: PropTypes.bool
    })).isRequired,
    onChange: PropTypes.func.isRequired,
    className: PropTypes.string,
    ariaLabel: PropTypes.string
};

export default FancyDropdown;