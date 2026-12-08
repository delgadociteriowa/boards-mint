import { Square } from '@/types/board';
import { createPieceStyle } from './uiSquare';

describe('Shogi piece styles', () => {
  it('styles promoted pieces in red', () => {
    const piece: Square = {
      id: 'sqr2-0',
      piece: 'と',
      pieceType: 'one',
      selected: false,
      promoted: true,
    };

    expect(createPieceStyle(piece, 'shogi')).toContain(
      'shogi-piece-promoted',
    );
  });
});
