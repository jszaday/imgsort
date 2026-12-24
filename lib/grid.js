/**
 * Index math for keyboard navigation in a row-major thumbnail grid.
 * Left/Right move one cell, Up/Down one row, Home/End jump to the ends.
 * Moves clamp at the edges (no wrap). Down from a row above a shorter, partial
 * last row with no cell directly below lands on the final cell.
 *
 * @param {number} index current cell, 0-based
 * @param {string} key a KeyboardEvent.key value
 * @param {number} cols columns per row (>= 1)
 * @param {number} count total cells
 * @returns {number} the new index; `index` unchanged for other keys or an empty grid
 */
export function gridMove(index, key, cols, count) {
    if (count <= 0) return index;
    const c = Math.max(1, Math.floor(cols) || 1);
    const last = count - 1;
    const clamp = (/** @type {number} */ n) => Math.min(last, Math.max(0, n));
    switch (key) {
        case 'ArrowLeft':
            return clamp(index - 1);
        case 'ArrowRight':
            return clamp(index + 1);
        case 'ArrowUp':
            return index - c >= 0 ? index - c : index;
        case 'ArrowDown':
            if (index + c <= last) return index + c;
            return Math.floor(index / c) < Math.floor(last / c) ? last : index;
        case 'Home':
            return 0;
        case 'End':
            return last;
        default:
            return index;
    }
}
