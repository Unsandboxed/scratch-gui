import React from 'react';

let realScratchPaint;
const getRealScratchPaint = () => {
    if (!realScratchPaint) {
        realScratchPaint = require('scratch-paint');
    }
    return realScratchPaint;
};

const getPaintEditorExport = () => {
    const mod = getRealScratchPaint();
    if (typeof mod.default === 'function') return mod.default;
    if (typeof mod.PaintEditor === 'function') return mod.PaintEditor;
    if (mod.default && typeof mod.default.default === 'function') return mod.default.default;
    return mod;
};

const getScratchPaintReducerExport = () => {
    const mod = getRealScratchPaint();
    if (typeof mod.ScratchPaintReducer === 'function') return mod.ScratchPaintReducer;
    if (mod.default && typeof mod.default.ScratchPaintReducer === 'function') {
        return mod.default.ScratchPaintReducer;
    }
    // Fallback for module shapes that only expose the reducer as default.
    if (typeof mod.default === 'function') return mod.default;
    return null;
};

const PaintEditor = props => React.createElement(getPaintEditorExport(), props);

const PLACEHOLDER_STATE = {};
let hasSetupReducer = false;
const ScratchPaintReducer = (state, action) => {
    const shouldInitializeReducer =
        hasSetupReducer ||
        typeof state === 'undefined' ||
        (action.type === 'scratch-gui/navigation/ACTIVATE_TAB' && action.activeTabIndex === 1);

    if (!hasSetupReducer && shouldInitializeReducer) {
        hasSetupReducer = true;
    }
    if (shouldInitializeReducer) {
        const reducer = getScratchPaintReducerExport();
        if (typeof reducer === 'function') {
            return reducer(state, action);
        }
        return state || {};
    }
    return PLACEHOLDER_STATE;
};

export {
    PaintEditor as default,
    ScratchPaintReducer
};
