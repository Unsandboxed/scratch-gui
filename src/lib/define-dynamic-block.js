// TODO: access `BlockType` and `ArgumentType` without reaching into VM
// Should we move these into a new extension support module or something?
import ArgumentType from 'scratch-vm/src/extension-support/argument-type';
import BlockType from 'scratch-vm/src/extension-support/block-type';
import ContextMenuContext from 'scratch-vm/src/extension-support/context-menu-context';
import log from './log.js';
import {injectExtensionBlockTheme} from './themes/blockHelpers';

const setupCustomContextMenu = (ScratchBlocks, contextMenuInfo, extendedOpcode) => {
    // Handle custom context menu options
    const customContextMenuForBlock = {
        /**
         * Add any custom context menu options to the dynamic block being defined.
         * See Blockly.Extensions.apply in scratch-blocks/core/extensions.js
         * for how the block becomes `this` behind the scenes.
         * @param {!Array} options List of menu options to add to.
         * @this Blockly.Block
         */
        customContextMenu: function (options) {
            contextMenuInfo.forEach(contextOption => {
                const option = {
                    enabled: true,
                    text: contextOption.text,
                    callback: () => {
                        if (contextOption.builtInCallback) {
                            switch (contextOption.builtInCallback) {
                            case 'EDIT_A_PROCEDURE':
                                // TODO FILL THIS IN
                                break;
                            case 'RENAME_A_VARIABLE':
                                // TODO FILL THIS IN
                                break;
                            }
                        } else if (contextOption.callback) {
                            contextOption.callback({blockInfo: JSON.parse(this.blockInfoText), sourceBlock: this});
                        }
                    }
                };

                // Decide whether to add this item to the context menu
                // based on the context that the block is in and the
                // provided `context` property of the item.
                switch (contextOption.context) {
                case ContextMenuContext.TOOLBOX_ONLY:
                    if (this.isInFlyout) options.push(option);
                    break;
                case ContextMenuContext.WORKSPACE_ONLY:
                    if (!this.isInFlyout) options.push(option);
                    break;
                case ContextMenuContext.ALL:
                default:
                    options.push(option);
                }
            });
        }
    };
    const contextMenuName = `${extendedOpcode}_context_menu`;
    // TODO we need some way of registering a context menu option only once for
    // each block (see try catch below)
    // This is similar to the issue we have with re-registering block definitions.
    // See todo in containers/blocks.jsx, in `handleBlocksInfoUpdate`
    try {
        ScratchBlocks.Extensions.registerMixin(contextMenuName, customContextMenuForBlock);
    } catch (e) {
        log.warn("Context menu callback was already registered, but we're going to ignore this for now");
    }
    return contextMenuName;
};

/**
 * Define a block using extension info which has the ability to dynamically determine (and update) its layout.
 * This functionality is used for extension blocks which can change its properties based on different state
 * information. For example, the `control_stop` block changes its shape based on which menu item is selected
 * and a variable block changes its text to reflect the variable name without using an editable field.
 * @param {object} ScratchBlocks - The ScratchBlocks name space.
 * @param {object} categoryInfo - Information about this block's extension category, including any menus and icons.
 * @param {object} staticBlockInfo - The base block information before any dynamic changes.
 * @param {string} extendedOpcode - The opcode for the block (including the extension ID).
 * @param {Theme} theme - the current theme
 */
// TODO: grow this until it can fully replace `_convertForScratchBlocks` in the VM runtime
const defineDynamicBlock = (ScratchBlocks, categoryInfo, staticBlockInfo, extendedOpcode, theme) => {
    // Set up context menus if any
    const contextMenuInfo = staticBlockInfo.info.customContextMenu;
    const contextMenuName = contextMenuInfo ?
        setupCustomContextMenu(ScratchBlocks, staticBlockInfo.info.customContextMenu, extendedOpcode) : '';

    return ({
        init: function () {
            const colors = injectExtensionBlockTheme(staticBlockInfo.json, theme);
            const blockJson = {
                type: extendedOpcode,
                inputsInline: true,
                category: categoryInfo.name,
                colour: colors.colour,
                colourSecondary: colors.colourSecondary,
                colourTertiary: colors.colourTertiary,
                colourQuaternary: colors.colourQuaternary
            };
            // There is a scratch-blocks / Blockly extension called "scratch_extension" which adjusts the styling of
            // blocks to allow for an icon, a feature of Scratch extension blocks. However, Scratch "core" extension
            // blocks don't have icons and so they should not use 'scratch_extension'. Adding a scratch-blocks / Blockly
            // extension after `jsonInit` isn't fully supported (?), so we decide now whether there will be an icon.
            if (staticBlockInfo.blockIconURI || categoryInfo.blockIconURI) {
                blockJson.extensions = ['scratch_extension'];
            }
    
            if (contextMenuInfo) {
                blockJson.extensions = blockJson.extensions || [];
                blockJson.extensions.push(contextMenuName);
            }
    
            // initialize the basics of the block, to be overridden & extended later by `domToMutation`
            this.jsonInit(blockJson);
            // initialize the cached block info used to carry block info from `domToMutation` to `mutationToDom`
            this.blockInfoText = '{}';
            // we need a block info update (through `domToMutation`) before we have a completely initialized block
            this.needsBlockInfoUpdate = true;
        },
        mutationToDom: function () {
            const container = document.createElement('mutation');
            container.setAttribute('blockInfo', this.blockInfoText);
            return container;
        },
        domToMutation: function (xmlElement) {
            const blockInfoText = xmlElement.getAttribute('blockInfo');
            if (!blockInfoText) return;
            if (!this.needsBlockInfoUpdate) {
                throw new Error('Attempted to update block info twice');
            }
            delete this.needsBlockInfoUpdate;
            this.blockInfoText = blockInfoText;
            const blockInfo = JSON.parse(blockInfoText);
    
            switch (blockInfo.blockType) {
            case BlockType.COMMAND:
            case BlockType.CONDITIONAL:
            case BlockType.LOOP:
                this.setOutputShape(ScratchBlocks.OUTPUT_SHAPE_SQUARE);
                this.setPreviousStatement(true);
                this.setNextStatement(!blockInfo.isTerminal);
                break;
            case BlockType.REPORTER:
                this.setOutput(true);
                this.setOutputShape(ScratchBlocks.OUTPUT_SHAPE_ROUND);
                if (!blockInfo.disableMonitor) {
                    this.setCheckboxInFlyout(true);
                }
                break;
            case BlockType.BOOLEAN:
                this.setOutput(true);
                this.setOutputShape(ScratchBlocks.OUTPUT_SHAPE_HEXAGONAL);
                break;
            case BlockType.HAT:
            case BlockType.EVENT:
                this.setOutputShape(ScratchBlocks.OUTPUT_SHAPE_SQUARE);
                this.setNextStatement(true);
                break;
            }

            if (blockInfo.color1 || blockInfo.color2 || blockInfo.color3) {
                // `setColour` handles undefined parameters by adjusting defined colors
                this.setColour(blockInfo.color1, blockInfo.color2, blockInfo.color3);
            }
    
            // Layout block arguments
            // TODO handle E/C Blocks
            const blockText = blockInfo.text;
            const args = [];
            const nonReporterMenuDefaults = {};
            let argCount = 0;
            const scratchBlocksStyleText = blockText.replace(/\[(.+?)]/g, (match, argName) => {
                const arg = blockInfo.arguments[argName];
                const menuName = arg && arg.menu;
                const menuInfo = menuName && categoryInfo.convertedMenuInfo ?
                    categoryInfo.convertedMenuInfo[menuName] : null;
                const hasMenu = Boolean(menuInfo);
                const canAcceptReporters = Boolean(menuInfo && menuInfo.acceptReporters);

                if (hasMenu && !canAcceptReporters) {
                    const isDynamicTerminalMenu = blockInfo.dynamicTerminalField === argName;
                    const terminalValues = Array.isArray(blockInfo.terminalValues) ?
                        blockInfo.terminalValues.map(value => String(value).trim().toLowerCase()) : [];
                    const dropdownOptions =
                        isDynamicTerminalMenu && Array.isArray(menuInfo.items) ?
                            function () {
                                const allOptions = menuInfo.items;
                                if (
                                    this.sourceBlock_ &&
                                    this.sourceBlock_.nextConnection &&
                                    this.sourceBlock_.nextConnection.isConnected()
                                ) {
                                    return allOptions.filter(option => {
                                        const optionValue = option && option[1];
                                        return !terminalValues.includes(String(optionValue).trim().toLowerCase());
                                    });
                                }
                                return allOptions;
                            } : menuInfo.items;

                    args.push({
                        type: 'field_dropdown',
                        name: argName,
                        options: dropdownOptions
                    });
                    if (arg && typeof arg.defaultValue !== 'undefined' && arg.defaultValue !== null) {
                        nonReporterMenuDefaults[argName] = String(arg.defaultValue);
                    }
                    return `%${++argCount}`;
                }

                switch (arg.type) {
                case ArgumentType.STRING:
                case ArgumentType.NUMBER:
                case ArgumentType.ANGLE:
                case ArgumentType.MATRIX:
                case ArgumentType.NOTE:
                case ArgumentType.COLOR:
                case ArgumentType.COSTUME:
                case ArgumentType.SOUND:
                    args.push({type: 'input_value', name: argName});
                    break;
                case ArgumentType.BOOLEAN:
                    args.push({type: 'input_value', name: argName, check: 'Boolean'});
                    break;
                case ArgumentType.IMAGE:
                    args.push({
                        type: 'field_image',
                        src: arg.dataURI || '',
                        width: 24,
                        height: 24,
                        flip_rtl: arg.flipRTL || false
                    });
                    break;
                }
                return `%${++argCount}`;
            });
            this.interpolate_(scratchBlocksStyleText, args);

            // Dynamic extension blocks skip normal field XML serialization, so restore
            // non-reporter menu values from blockInfo argument defaults.
            for (const [fieldName, fieldValue] of Object.entries(nonReporterMenuDefaults)) {
                const field = this.getField(fieldName);
                if (!field || typeof field.setValue !== 'function') {
                    continue;
                }
                field.setValue(fieldValue);
            }

            // Match control_stop behavior for terminal/non-terminal toggles by
            // mutating blockInfo + connection shape inside a field validator.
            const terminalFieldName = blockInfo.dynamicTerminalField;
            if (terminalFieldName) {
                const terminalField = this.getField(terminalFieldName);
                if (terminalField && !terminalField.__dynamicTerminalValidatorInstalled) {
                    const terminalValues = Array.isArray(blockInfo.terminalValues) ?
                        blockInfo.terminalValues.map(value => String(value).trim().toLowerCase()) : [];
                    const previousValidator = typeof terminalField.getValidator === 'function' ?
                        terminalField.getValidator() : null;

                    terminalField.setValidator(function (option) {
                        ScratchBlocks.Events.setGroup(true);
                        try {
                            let nextOption = option;
                            if (typeof previousValidator === 'function') {
                                nextOption = previousValidator.call(this, option);
                            }
                            if (nextOption === null) {
                                return null;
                            }

                            const sourceBlock = this.sourceBlock_;
                            if (!sourceBlock) {
                                this.setValue(nextOption);
                                return null;
                            }

                            const oldMutation = ScratchBlocks.Xml.domToText(sourceBlock.mutationToDom());
                            const normalizedValue = String(nextOption).trim().toLowerCase();
                            const shouldBeTerminal = terminalValues.includes(normalizedValue);

                            let nextBlockInfo = null;
                            if (sourceBlock.blockInfoText) {
                                try {
                                    nextBlockInfo = JSON.parse(sourceBlock.blockInfoText);
                                } catch (error) {
                                    nextBlockInfo = null;
                                }
                            }
                            if (nextBlockInfo) {
                                nextBlockInfo.isTerminal = shouldBeTerminal;
                                if (
                                    nextBlockInfo.arguments &&
                                    nextBlockInfo.arguments[terminalFieldName]
                                ) {
                                    nextBlockInfo.arguments[terminalFieldName].defaultValue = nextOption;
                                }
                                sourceBlock.blockInfoText = JSON.stringify(nextBlockInfo);
                            }

                            sourceBlock.setNextStatement(!shouldBeTerminal);
                            const newMutation = ScratchBlocks.Xml.domToText(sourceBlock.mutationToDom());
                            ScratchBlocks.Events.fire(new ScratchBlocks.Events.BlockChange(
                                sourceBlock,
                                'mutation',
                                null,
                                oldMutation,
                                newMutation
                            ));

                            this.setValue(nextOption);
                            return null;
                        } finally {
                            ScratchBlocks.Events.setGroup(false);
                        }
                    });

                    terminalField.__dynamicTerminalValidatorInstalled = true;
                }
            }
        }
    });
};

export default defineDynamicBlock;
