import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
import {createPortal} from 'react-dom';

import DeleteButton from '../delete-button/delete-button.jsx';
import styles from './sprite-selector-item.css';
import DragConstants from '../../lib/drag-constants';
import {ContextMenuTrigger} from 'react-contextmenu';
import {DangerousMenuItem, ContextMenu, MenuItem} from '../context-menu/context-menu.jsx';
import {FormattedMessage} from 'react-intl';

// react-contextmenu requires unique id to match trigger and context menu
let nextContextMenuId = 0;

const SpriteSelectorItem = props => {
    const [contextMenuId] = React.useState(() => `asset-context-menu-${nextContextMenuId++}`);
    const isModernSpriteRow = props.isModern && props.dragType === DragConstants.SPRITE;
    const isCompactRow = isModernSpriteRow && props.compact;
    const isUltraCompactRow = isModernSpriteRow && props.density === 'ultra';
    const [isRenaming, setIsRenaming] = React.useState(false);
    const [draftName, setDraftName] = React.useState(String(props.name || ''));
    const renameInputRef = React.useRef(null);

    React.useEffect(() => {
        if (!isRenaming) {
            setDraftName(String(props.name || ''));
        }
    }, [props.name, isRenaming]);

    React.useEffect(() => {
        if (!props.selected && isRenaming) {
            setIsRenaming(false);
            setDraftName(String(props.name || ''));
        }
    }, [props.selected, isRenaming, props.name]);

    React.useEffect(() => {
        if (isRenaming && renameInputRef.current) {
            renameInputRef.current.focus();
            renameInputRef.current.select();
        }
    }, [isRenaming]);

    const commitRename = React.useCallback(() => {
        if (typeof props.onRenameSprite !== 'function') {
            setIsRenaming(false);
            return;
        }
        const nextName = String(draftName || '').trim();
        const currentName = String(props.name || '');
        if (nextName && nextName !== currentName) {
            props.onRenameSprite(nextName);
        }
        setIsRenaming(false);
        setDraftName(currentName);
    }, [draftName, props]);

    const cancelRename = React.useCallback(() => {
        setIsRenaming(false);
        setDraftName(String(props.name || ''));
    }, [props.name]);

    const startRename = React.useCallback(e => {
        if (!isModernSpriteRow || !props.selected) return;
        e.preventDefault();
        e.stopPropagation();
        setDraftName(String(props.name || ''));
        setIsRenaming(true);
    }, [isModernSpriteRow, props.selected, props.name]);

    const handleNameKeyDown = React.useCallback(e => {
        e.stopPropagation();
        if (e.key === 'Enter') {
            e.preventDefault();
            commitRename();
        } else if (e.key === 'Escape') {
            e.preventDefault();
            cancelRename();
        }
    }, [commitRename, cancelRename]);

    return (
        <ContextMenuTrigger
            attributes={{
                'data-context-menu-id': contextMenuId,
                className: classNames(props.className, styles.spriteSelectorItem, {
                    [styles.isSelected]: props.selected,
                    [styles.modernSpriteRow]: isModernSpriteRow,
                        [styles.compactRow]: isCompactRow,
                        [styles.ultraCompactRow]: isUltraCompactRow
                }),
                onClick: props.onClick,
                onMouseEnter: props.onMouseEnter,
                onMouseLeave: props.onMouseLeave,
                onMouseDown: props.onMouseDown,
                onTouchStart: props.onMouseDown
            }}
            disable={props.preventContextMenu}
            id={contextMenuId}
            ref={props.componentRef}
        >
        {typeof props.number === 'undefined' ? null : (
            <div className={styles.number}>{props.number}</div>
        )}
        {isModernSpriteRow && typeof props.onToggleVisibility === 'function' ? (
            <button
                className={styles.visibilityToggle}
                type="button"
                title={props.visible ? 'Hide sprite' : 'Show sprite'}
                onClick={props.onToggleVisibility}
                onMouseDown={e => e.stopPropagation()}
                onTouchStart={e => e.stopPropagation()}
            >
                <span
                    className={classNames(styles.visibilityIcon, {
                        [styles.visibilityIconVisible]: props.visible,
                        [styles.visibilityIconHiddenState]: !props.visible,
                        [styles.visibilityHidden]: !props.visible
                    })}
                />
            </button>
        ) : null}
        {(props.costumeURL && !isCompactRow) ? (
            <div className={styles.spriteImageOuter}>
                <div className={styles.spriteImageInner}>
                    <img
                        className={styles.spriteImage}
                        draggable={false}
                        loading="lazy"
                        src={props.costumeURL}
                    />
                </div>
            </div>
        ) : null}
        <div
            className={classNames(styles.spriteInfo, {
                [styles.spriteInfoEditing]: isRenaming
            })}
        >
            {isRenaming ? (
                <input
                    className={styles.spriteNameEditor}
                    maxLength="100"
                    ref={renameInputRef}
                    type="text"
                    value={draftName}
                    onBlur={commitRename}
                    onChange={e => setDraftName(e.target.value)}
                    onClick={e => e.stopPropagation()}
                    onDoubleClick={e => e.stopPropagation()}
                    onKeyDown={handleNameKeyDown}
                    onMouseDown={e => e.stopPropagation()}
                />
            ) : (
                <div
                    className={styles.spriteName}
                    title={isModernSpriteRow ? 'Click to rename' : undefined}
                    onClick={startRename}
                    onMouseDown={e => e.stopPropagation()}
                >
                    {props.name}
                </div>
            )}
            {props.details ? (
                <div className={styles.spriteDetails}>{props.details}</div>
            ) : null}
        </div>
        {(props.selected && props.onDeleteButtonClick) ? (
            <DeleteButton
                className={styles.deleteButton}
                onClick={props.onDeleteButtonClick}
            />
        ) : null }
        {props.onDuplicateButtonClick || props.onDeleteButtonClick || props.onExportButtonClick ? createPortal(
            <div id={contextMenuId}>
                <ContextMenu id={contextMenuId}>
                    {props.onDuplicateButtonClick ? (
                        <MenuItem onClick={props.onDuplicateButtonClick}>
                            <FormattedMessage
                                defaultMessage="duplicate"
                                description="Menu item to duplicate in the right click menu"
                                id="gui.spriteSelectorItem.contextMenuDuplicate"
                            />
                        </MenuItem>
                    ) : null}
                    {props.onExportButtonClick ? (
                        <MenuItem onClick={props.onExportButtonClick}>
                            <FormattedMessage
                                defaultMessage="export"
                                description="Menu item to export the selected item"
                                id="gui.spriteSelectorItem.contextMenuExport"
                            />
                        </MenuItem>
                    ) : null }
                    {props.onRenameButtonClick && !isModernSpriteRow ? (
                        <MenuItem onClick={props.onRenameButtonClick}>
                            <FormattedMessage
                                defaultMessage="rename"
                                description="Menu item to rename an item"
                                id="tw.spriteSelectorItem.rename"
                            />
                        </MenuItem>
                    ) : null}
                    {props.onDeleteButtonClick ? (
                        <DangerousMenuItem onClick={props.onDeleteButtonClick}>
                            <FormattedMessage
                                defaultMessage="delete"
                                description="Menu item to delete in the right click menu"
                                id="gui.spriteSelectorItem.contextMenuDelete"
                            />
                        </DangerousMenuItem>
                    ) : null }
                </ContextMenu>
            </div>,
            document.body
        ) : null}
        </ContextMenuTrigger>
    );
};

SpriteSelectorItem.propTypes = {
    className: PropTypes.string,
    componentRef: PropTypes.func,
    costumeURL: PropTypes.string,
    details: PropTypes.string,
    name: PropTypes.any,
    number: PropTypes.number,
    onClick: PropTypes.func,
    onDeleteButtonClick: PropTypes.func,
    onDuplicateButtonClick: PropTypes.func,
    onExportButtonClick: PropTypes.func,
    onRenameButtonClick: PropTypes.func,
    onRenameSprite: PropTypes.func,
    onToggleVisibility: PropTypes.func,
    onMouseDown: PropTypes.func,
    onMouseEnter: PropTypes.func,
    onMouseLeave: PropTypes.func,
    preventContextMenu: PropTypes.bool,
    selected: PropTypes.bool.isRequired,
    visible: PropTypes.bool,
    isModern: PropTypes.bool,
    compact: PropTypes.bool,
    density: PropTypes.oneOf(['comfortable', 'compact', 'ultra'])
};

SpriteSelectorItem.defaultProps = {
    compact: false,
    density: 'comfortable'
};

export default SpriteSelectorItem;
