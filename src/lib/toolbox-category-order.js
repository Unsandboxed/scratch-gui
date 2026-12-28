const moveCategory = (saved, visible, moved, before) => {
    if (!visible.includes(moved) || moved === before || (before !== null && !visible.includes(before))) {
        return saved;
    }
    // Keep unloaded extensions in their saved positions.
    const order = [...new Set([...saved, ...visible])].filter(id => id !== moved);
    order.splice(before === null ? order.length : order.indexOf(before), 0, moved);
    return order;
};

const categoryNodes = tree => Array.from(tree.children).filter(node =>
    node.localName === 'category' && node.getAttribute('id')
);

const applyCategoryOrder = (tree, order) => {
    const nodes = categoryNodes(tree);
    const ranks = new Map(order.map((id, i) => [id, i]));
    const rank = node => ranks.get(node.getAttribute('id')) ?? Infinity;
    const sorted = nodes.slice().sort((a, b) => rank(a) - rank(b));
    // Leave separators and other toolbox nodes in place.
    const slots = nodes.map((node, i) => {
        if (node === sorted[i]) return null;
        const slot = tree.ownerDocument.createTextNode('');
        tree.replaceChild(slot, node);
        return slot;
    });
    slots.forEach((slot, i) => {
        if (slot) tree.replaceChild(sorted[i], slot);
    });
    return tree;
};

export {applyCategoryOrder, categoryNodes, moveCategory};
