import boardReducer, {
  buildSyncGrid,
  flipPiece,
  movePiece,
  selectGame,
} from './boardSlice';

describe('Go stone interaction', () => {
  it('places, flips, and removes stones like Reversi', () => {
    let state = boardReducer(undefined, selectGame('go'));
    state = boardReducer(state, buildSyncGrid());

    state = boardReducer(state, flipPiece('sqr0-0'));
    expect(state.gameGrid[0][0].pieceType).toBe('one');
    expect(state.phaseTwo).toBe(true);

    state = boardReducer(state, flipPiece('sqr0-1'));
    expect(state.gameGrid[0][1].pieceType).toBe('two');
    expect(state.phaseTwo).toBe(false);

    state = boardReducer(state, flipPiece('sqr0-0'));
    expect(state.gameGrid[0][0].pieceType).toBe('two');

    state = boardReducer(state, flipPiece('sqr0-0'));
    expect(state.gameGrid[0][0].piece).toBe('');
    expect(state.gameGrid[0][0].pieceType).toBe('');
    expect(state.gameGrid.flat().filter((square) => square.piece)).toHaveLength(
      1,
    );
  });
});

describe('Checkers king interaction', () => {
  it('toggles the king icon on the same square and ends phase two', () => {
    let state = boardReducer(undefined, selectGame('checkers'));
    state = boardReducer(state, buildSyncGrid());
    state = boardReducer(state, movePiece('sqr2-1'));

    state = boardReducer(state, movePiece('sqr2-1'));
    expect(state.gameGrid[2][1].isKing).toBe(true);
    expect(state.gameGrid[2][1].selected).toBe(false);
    expect(state.selectedSqr).toEqual([null, null]);
    expect(state.phaseTwo).toBe(false);

    state = boardReducer(state, movePiece('sqr2-1'));
    state = boardReducer(state, movePiece('sqr2-1'));
    expect(state.gameGrid[2][1].isKing).toBe(false);
    expect(state.gameGrid[2][1].selected).toBe(false);
    expect(state.phaseTwo).toBe(false);
  });

  it('keeps the king icon with its piece after moving', () => {
    let state = boardReducer(undefined, selectGame('checkers'));
    state = boardReducer(state, buildSyncGrid());
    state = boardReducer(state, movePiece('sqr2-1'));
    state = boardReducer(state, movePiece('sqr2-1'));
    state = boardReducer(state, movePiece('sqr2-1'));
    state = boardReducer(state, movePiece('sqr5-1'));

    expect(state.gameGrid[5][1].isKing).toBe(true);
    expect(state.gameGrid[2][1].isKing).toBe(false);
  });
});
