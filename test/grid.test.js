import { describe, it, expect } from 'vitest';
import { gridMove } from '../lib/grid.js';

// 7 cells, 3 columns:  0 1 2 / 3 4 5 / 6
describe('gridMove', () => {
    it('moves by one cell and one row', () => {
        expect(gridMove(4, 'ArrowLeft', 3, 7)).toBe(3);
        expect(gridMove(4, 'ArrowRight', 3, 7)).toBe(5);
        expect(gridMove(4, 'ArrowUp', 3, 7)).toBe(1);
        expect(gridMove(1, 'ArrowDown', 3, 7)).toBe(4);
    });

    it('clamps at the first and last cell', () => {
        expect(gridMove(0, 'ArrowLeft', 3, 7)).toBe(0);
        expect(gridMove(6, 'ArrowRight', 3, 7)).toBe(6);
        expect(gridMove(1, 'ArrowUp', 3, 7)).toBe(1); // first row: stay
        expect(gridMove(6, 'ArrowDown', 3, 7)).toBe(6); // last row: stay
    });

    it('goes to the final cell when the partial last row has no cell below', () => {
        expect(gridMove(5, 'ArrowDown', 3, 7)).toBe(6);
        expect(gridMove(4, 'ArrowDown', 3, 7)).toBe(6);
        expect(gridMove(3, 'ArrowDown', 3, 7)).toBe(6);
    });

    it('supports Home / End and ignores other keys', () => {
        expect(gridMove(4, 'Home', 3, 7)).toBe(0);
        expect(gridMove(4, 'End', 3, 7)).toBe(6);
        expect(gridMove(4, 'x', 3, 7)).toBe(4);
    });

    it('handles a single column, one cell, and an empty grid', () => {
        expect(gridMove(1, 'ArrowDown', 1, 3)).toBe(2);
        expect(gridMove(1, 'ArrowUp', 1, 3)).toBe(0);
        expect(gridMove(0, 'ArrowDown', 4, 1)).toBe(0);
        expect(gridMove(0, 'ArrowRight', 4, 0)).toBe(0);
    });
});
