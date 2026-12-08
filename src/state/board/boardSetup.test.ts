import { buildGameGrid } from './boardSetup';

describe('Go board setup', () => {
  it('creates an empty 19 by 19 board', () => {
    const grid = buildGameGrid('go');

    expect(grid).toHaveLength(19);
    expect(grid.every((row) => row.length === 19)).toBe(true);
    expect(grid.flat().every((square) => square.piece === '')).toBe(true);
  });
});

describe('Shogi board setup', () => {
  it('creates a standard 9 by 9 opening position', () => {
    const grid = buildGameGrid('shogi');

    expect(grid).toHaveLength(9);
    expect(grid.every((row) => row.length === 9)).toBe(true);
    expect(grid.flat().filter((square) => square.piece)).toHaveLength(40);
    expect(grid[0].map((square) => square.piece)).toEqual([
      '香',
      '桂',
      '銀',
      '金',
      '王',
      '金',
      '銀',
      '桂',
      '香',
    ]);
    expect(grid[1][1].piece).toBe('飛');
    expect(grid[1][7].piece).toBe('角');
    expect(grid[2].every((square) => square.piece === '歩')).toBe(true);
    expect(grid[6].every((square) => square.piece === '歩')).toBe(true);
    expect(grid[7][1].piece).toBe('角');
    expect(grid[7][7].piece).toBe('飛');
    expect(grid[8][4].piece).toBe('玉');
  });
});
