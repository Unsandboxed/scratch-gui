import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';

import Box from '../box/box.jsx';
import Label from '../forms/label.jsx';
import Input from '../forms/input.jsx';
import BufferedInputHOC from '../forms/buffered-input-hoc.jsx';
import DirectionPicker from '../../containers/direction-picker.jsx';

import {injectIntl, intlShape, defineMessages, FormattedMessage} from 'react-intl';

import {STAGE_DISPLAY_SIZES} from '../../lib/layout-constants.js';
import {isWideLocale} from '../../lib/locale-utils.js';

import styles from './sprite-info.css';

import xIcon from './icon--x.svg';
import yIcon from './icon--y.svg';
import showIcon from '!!../../lib/tw-recolor/build!./icon--show.svg';
import hideIcon from '!!../../lib/tw-recolor/build!./icon--hide.svg';
import ToggleButtons from '../toggle-buttons/toggle-buttons.jsx';

const BufferedInput = BufferedInputHOC(Input);
const normalizeTags = tags => {
    if (!Array.isArray(tags)) return [];
    const seen = new Set();
    const out = [];
    for (const tag of tags) {
        const normalized = String(tag || '').trim();
        if (!normalized || seen.has(normalized)) continue;
        seen.add(normalized);
        out.push(normalized);
    }
    return out;
};

const messages = defineMessages({
    spritePlaceholder: {
        id: 'gui.SpriteInfo.spritePlaceholder',
        defaultMessage: 'Name',
        description: 'Placeholder text for sprite name'
    },
    showSpriteAction: {
        id: 'gui.SpriteInfo.showSpriteAction',
        defaultMessage: 'Show sprite',
        description: 'Tooltip for show sprite button'
    },
    hideSpriteAction: {
        id: 'gui.SpriteInfo.hideSpriteAction',
        defaultMessage: 'Hide sprite',
        description: 'Tooltip for hide sprite button'
    },
    collapseSpritePropertiesAction: {
        id: 'gui.SpriteInfo.collapseSpritePropertiesAction',
        defaultMessage: 'Hide properties',
        description: 'Tooltip for collapsing the sprite properties panel'
    },
    expandSpritePropertiesAction: {
        id: 'gui.SpriteInfo.expandSpritePropertiesAction',
        defaultMessage: 'Show properties',
        description: 'Tooltip for expanding the sprite properties panel'
    },
    spriteLabel: {
        id: 'gui.SpriteInfo.spriteLabel',
        defaultMessage: 'Sprite',
        description: 'Fallback label when sprite name is unavailable in collapsed panel'
    },
    tagsLabel: {
        id: 'gui.SpriteInfo.tagsLabel',
        defaultMessage: 'Sprite tags',
        description: 'Sprite info tags label'
    },
    tagsPlaceholder: {
        id: 'gui.SpriteInfo.tagsPlaceholder',
        defaultMessage: 'Type a tag and press Enter',
        description: 'Placeholder text for sprite tags'
    }
});

class SpriteInfo extends React.Component {
    constructor (props) {
        super(props);
        this.state = {
            tagDraft: ''
        };
        this.handleTagDraftChange = this.handleTagDraftChange.bind(this);
        this.handleTagDraftKeyDown = this.handleTagDraftKeyDown.bind(this);
        this.commitTagDraft = this.commitTagDraft.bind(this);
        this.handleRemoveTag = this.handleRemoveTag.bind(this);
    }
    shouldComponentUpdate (nextProps, nextState) {
        return (
            this.props.isModern !== nextProps.isModern ||
            this.props.rotationStyle !== nextProps.rotationStyle ||
            this.props.disabled !== nextProps.disabled ||
            this.props.isCollapsed !== nextProps.isCollapsed ||
            this.props.name !== nextProps.name ||
            this.state.tagDraft !== nextState.tagDraft ||
            String(this.props.tags || '') !== String(nextProps.tags || '') ||
            this.props.stageSize !== nextProps.stageSize ||
            this.props.visible !== nextProps.visible ||
            // Only update these if rounded value has changed
            Math.round(this.props.direction) !== Math.round(nextProps.direction) ||
            Math.round(this.props.size) !== Math.round(nextProps.size) ||
            Math.round(this.props.x) !== Math.round(nextProps.x) ||
            Math.round(this.props.y) !== Math.round(nextProps.y)
        );
    }
    handleTagDraftChange (e) {
        this.setState({tagDraft: e.target.value});
    }
    commitTagDraft () {
        if (this.props.disabled) return;
        const draft = String(this.state.tagDraft || '').trim();
        if (!draft) return;
        const tags = normalizeTags(this.props.tags);
        if (!tags.includes(draft)) {
            this.props.onChangeTags([...tags, draft]);
        }
        this.setState({tagDraft: ''});
    }
    handleTagDraftKeyDown (e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            this.commitTagDraft();
        }
    }
    handleRemoveTag (tagToRemove) {
        if (this.props.disabled) return;
        this.props.onChangeTags(normalizeTags(this.props.tags).filter(tag => tag !== tagToRemove));
    }
    render () {
        const {
            isCollapsed,
            stageSize
        } = this.props;

        const sizeLabel = (
            <FormattedMessage
                defaultMessage="Size"
                description="Sprite info size label"
                id="gui.SpriteInfo.size"
            />
        );

        const labelAbove = isWideLocale(this.props.intl.locale);
        const toggleLabel = this.props.intl.formatMessage(isCollapsed ?
            messages.expandSpritePropertiesAction :
            messages.collapseSpritePropertiesAction
        );
        const showSizeControl = stageSize === STAGE_DISPLAY_SIZES.full;
        const showDirectionControl = stageSize !== STAGE_DISPLAY_SIZES.small;
        const collapsedSpriteLabel = this.props.disabled ?
            this.props.intl.formatMessage(messages.spriteLabel) :
            this.props.name;

        const spriteNameInput = this.props.isModern ? null : (
            <BufferedInput
                className={classNames(
                    styles.spriteInput,
                    {
                        [styles.columnInput]: labelAbove
                    }
                )}
                disabled={this.props.disabled}
                placeholder={this.props.intl.formatMessage(messages.spritePlaceholder)}
                tabIndex="0"
                type="text"
                value={this.props.disabled ? '' : this.props.name}
                onSubmit={this.props.onChangeName}
            />
        );

        const normalizedTags = normalizeTags(this.props.tags);
        const hasTags = normalizedTags.length > 0;
        const tagsLabel = this.props.intl.formatMessage(messages.tagsLabel);
        const tagsInput = (
            <Label
                secondary
                above={labelAbove}
                text={tagsLabel}
            >
                <Input
                    className={styles.tagsEntry}
                    disabled={this.props.disabled}
                    placeholder={this.props.intl.formatMessage(messages.tagsPlaceholder)}
                    tabIndex="0"
                    type="text"
                    value={this.state.tagDraft}
                    onChange={this.handleTagDraftChange}
                    onKeyDown={this.handleTagDraftKeyDown}
                />
            </Label>
        );
        const tagsChips = (
            <div className={styles.tagsList}>
                {normalizedTags.map(tag => (
                    <span
                        className={styles.tagChip}
                        key={tag}
                    >
                        <span className={styles.tagChipText}>{tag}</span>
                        <button
                            className={styles.tagRemove}
                            disabled={this.props.disabled}
                            type="button"
                            onClick={() => this.handleRemoveTag(tag)}
                        >
                            x
                        </button>
                    </span>
                ))}
            </div>
        );

        const xPosition = (
            <div className={styles.group}>
                {
                    (stageSize === STAGE_DISPLAY_SIZES.full || stageSize === STAGE_DISPLAY_SIZES.large) ?
                        <div className={styles.iconWrapper}>
                            <img
                                aria-hidden="true"
                                className={classNames(styles.xIcon, styles.icon)}
                                src={xIcon}
                                draggable={false}
                            />
                        </div> :
                        null
                }
                <Label text="x">
                    <BufferedInput
                        small
                        disabled={this.props.disabled}
                        placeholder="x"
                        tabIndex="0"
                        type="number"
                        value={this.props.disabled ? '' : Math.round(this.props.x)}
                        onSubmit={this.props.onChangeX}
                    />
                </Label>
            </div>
        );

        const yPosition = (
            <div className={styles.group}>
                {
                    (stageSize === STAGE_DISPLAY_SIZES.full || stageSize === STAGE_DISPLAY_SIZES.large) ?
                        <div className={styles.iconWrapper}>
                            <img
                                aria-hidden="true"
                                className={classNames(styles.yIcon, styles.icon)}
                                src={yIcon}
                                draggable={false}
                            />
                        </div> :
                        null
                }
                <Label text="y">
                    <BufferedInput
                        small
                        disabled={this.props.disabled}
                        placeholder="y"
                        tabIndex="0"
                        type="number"
                        value={this.props.disabled ? '' : Math.round(this.props.y)}
                        onSubmit={this.props.onChangeY}
                    />
                </Label>
            </div>
        );

        const sizeControl = (
            <div className={classNames(styles.group, styles.largerInput)}>
                <Label
                    secondary
                    above={labelAbove}
                    text={sizeLabel}
                >
                    <BufferedInput
                        small
                        disabled={this.props.disabled}
                        label={sizeLabel}
                        tabIndex="0"
                        type="number"
                        value={this.props.disabled ? '' : Math.round(this.props.size)}
                        onSubmit={this.props.onChangeSize}
                    />
                </Label>
            </div>
        );

        const directionControl = (
            <div className={classNames(styles.group, styles.largerInput)}>
                <DirectionPicker
                    direction={Math.round(this.props.direction)}
                    disabled={this.props.disabled}
                    labelAbove={labelAbove}
                    rotationStyle={this.props.rotationStyle}
                    onChangeDirection={this.props.onChangeDirection}
                    onChangeRotationStyle={this.props.onChangeRotationStyle}
                    removeRotationStyle={false}
                />
            </div>
        );

        const collapseControl = (
            <div className={styles.collapseControlRow}>
                {isCollapsed ? (
                    <div className={styles.collapsedLabel}>{collapsedSpriteLabel}</div>
                ) : <div />}
                <button
                    aria-expanded={!isCollapsed}
                    className={classNames(styles.collapseToggle, {
                        [styles.collapseToggleCollapsed]: isCollapsed
                    })}
                    title={toggleLabel}
                    type="button"
                    onClick={e => {
                        e.stopPropagation();
                        this.props.onToggleCollapsed();
                    }}
                >
                    <span className={styles.collapseToggleIcon} />
                </button>
            </div>
        );

        if (stageSize === STAGE_DISPLAY_SIZES.small) {
            return (
                <Box className={classNames(styles.spriteInfo, {
                    [styles.spriteInfoCollapsed]: isCollapsed,
                    [styles.noTags]: !hasTags,
                    [styles.stageOnLeft]: this.props.stageOnLeft
                })}
                    onClick={isCollapsed ? this.props.onToggleCollapsed : null}
                >
                    {isCollapsed ? null : (
                        <div>
                            {spriteNameInput ? (
                                <div className={classNames(styles.row, styles.rowPrimary)}>
                                    <div className={styles.group}>
                                        {spriteNameInput}
                                    </div>
                                </div>
                            ) : null}
                            {this.props.isModern ? (
                                <div className={classNames(styles.row, styles.rowSecondary, styles.rowMetrics)}>
                                    {showSizeControl ? sizeControl : null}
                                    {showDirectionControl ? directionControl : null}
                                    {xPosition}
                                    {yPosition}
                                </div>
                            ) : (
                                <div className={classNames(styles.row, styles.rowSecondary)}>
                                    {xPosition}
                                    {yPosition}
                                </div>
                            )}
                            <div className={classNames(styles.row, styles.rowSecondary)}>
                                <div className={styles.group}>
                                    {tagsInput}
                                </div>
                            </div>
                            {hasTags ? (
                                <div className={classNames(styles.row, styles.rowTagsChips)}>
                                    <div className={styles.group}>
                                        {tagsChips}
                                    </div>
                                </div>
                            ) : null}
                        </div>
                    )}
                    {collapseControl}
                </Box>
            );
        }

        return (
            <Box className={classNames(styles.spriteInfo, {
                [styles.spriteInfoCollapsed]: isCollapsed,
                [styles.noTags]: !hasTags,
                [styles.stageOnLeft]: this.props.stageOnLeft
            })}
                onClick={isCollapsed ? this.props.onToggleCollapsed : null}
            >
                {isCollapsed ? null : (
                    <div>
                        {this.props.isModern ? (
                            <div className={classNames(styles.row, styles.rowPrimary, styles.rowMetrics)}>
                                {showSizeControl ? sizeControl : null}
                                {showDirectionControl ? directionControl : null}
                                {xPosition}
                                {yPosition}
                            </div>
                        ) : (
                            <>
                                <div className={classNames(styles.row, styles.rowPrimary)}>
                                    {spriteNameInput ? (
                                        <div className={styles.group}>
                                            {spriteNameInput}
                                        </div>
                                    ) : null}
                                    {xPosition}
                                    {yPosition}
                                </div>
                                <div className={classNames(styles.row, styles.rowSecondary)}>
                                    <div className={classNames(labelAbove ? styles.column : styles.group, styles.visibilityToggleGroup)}>
                                        <ToggleButtons
                                            buttons={[
                                                {
                                                    handleClick: this.props.onClickVisible,
                                                    icon: showIcon,
                                                    isSelected: this.props.visible && !this.props.disabled,
                                                    title: this.props.intl.formatMessage(messages.showSpriteAction)
                                                },
                                                {
                                                    handleClick: this.props.onClickNotVisible,
                                                    icon: hideIcon,
                                                    isSelected: !this.props.visible && !this.props.disabled,
                                                    title: this.props.intl.formatMessage(messages.hideSpriteAction)
                                                }
                                            ]}
                                            disabled={this.props.disabled}
                                        />
                                    </div>
                                    {showSizeControl ? sizeControl : null}
                                    {showDirectionControl ? directionControl : null}
                                </div>
                            </>
                        )}
                        <div className={classNames(styles.row, styles.rowTertiary)}>
                            <div className={classNames(styles.group, styles.tagsGroup)}>
                                {tagsInput}
                            </div>
                        </div>
                        {hasTags ? (
                            <div className={classNames(styles.row, styles.rowTagsChips)}>
                                <div className={classNames(styles.group, styles.tagsGroup)}>
                                    {tagsChips}
                                </div>
                            </div>
                        ) : null}
                    </div>
                )}
                {collapseControl}
            </Box>
        );
    }
}

SpriteInfo.propTypes = {
    direction: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number
    ]),
    disabled: PropTypes.bool,
    intl: intlShape,
    name: PropTypes.string,
    onChangeDirection: PropTypes.func,
    onChangeName: PropTypes.func,
    onChangeRotationStyle: PropTypes.func,
    onChangeSize: PropTypes.func,
    onChangeX: PropTypes.func,
    onChangeY: PropTypes.func,
    onClickNotVisible: PropTypes.func,
    onClickVisible: PropTypes.func,
    onToggleCollapsed: PropTypes.func,
    isModern: PropTypes.bool,
    rotationStyle: PropTypes.string,
    removeRotationStyle: PropTypes.bool,
    size: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number
    ]),
    stageSize: PropTypes.oneOf(Object.keys(STAGE_DISPLAY_SIZES)).isRequired,
    tags: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.arrayOf(PropTypes.string)
    ]),
    visible: PropTypes.bool,
    x: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number
    ]),
    onChangeTags: PropTypes.func,
    isCollapsed: PropTypes.bool,
    y: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number
    ]),
    stageOnLeft: PropTypes.bool,
};

export default injectIntl(SpriteInfo);
