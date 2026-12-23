import boardReducer, {
  buildSyncGrid,
  cycleStoneMode,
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

describe('Go and Reversi stone mode', () => {
  it('places white stones and converts black stones to white in white mode', () => {
    let state = boardReducer(undefined, selectGame('reversi'));
    state = boardReducer(state, buildSyncGrid());
    state = boardReducer(state, cycleStoneMode());

    state = boardReducer(state, flipPiece('sqr3-3'));
    expect(state.gameGrid[3][3].pieceType).toBe('one');

    state = boardReducer(state, flipPiece('sqr0-0'));
    expect(state.gameGrid[0][0].pieceType).toBe('one');
    state = boardReducer(state, flipPiece('sqr0-0'));
    expect(state.gameGrid[0][0].piece).toBe('');
  });

  it('places black stones and converts white stones to black in black mode', () => {
    let state = boardReducer(undefined, selectGame('reversi'));
    state = boardReducer(state, buildSyncGrid());
    state = boardReducer(state, cycleStoneMode());
    state = boardReducer(state, cycleStoneMode());

    state = boardReducer(state, flipPiece('sqr3-4'));
    expect(state.gameGrid[3][4].pieceType).toBe('two');

    state = boardReducer(state, flipPiece('sqr0-0'));
    expect(state.gameGrid[0][0].pieceType).toBe('two');
    state = boardReducer(state, flipPiece('sqr0-0'));
    expect(state.gameGrid[0][0].piece).toBe('');
  });

  it('cycles back to alternating mode and ignores mode cycling for other games', () => {
    let state = boardReducer(undefined, selectGame('go'));
    state = boardReducer(state, cycleStoneMode());
    state = boardReducer(state, cycleStoneMode());
    state = boardReducer(state, cycleStoneMode());
    expect(state.stoneMode).toBe('alternating');

    state = boardReducer(state, selectGame('chess'));
    state = boardReducer(state, cycleStoneMode());
    expect(state.stoneMode).toBe('alternating');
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

describe('Shogi movement and promotion', () => {
  it('promotes a pawn when the selected square is clicked again', () => {
    let state = boardReducer(undefined, selectGame('shogi'));
    state = boardReducer(state, buildSyncGrid());
    state = boardReducer(state, movePiece('sqr6-0'));
    state = boardReducer(state, movePiece('sqr6-0'));

    expect(state.gameGrid[6][0].piece).toBe('と');
    expect(state.gameGrid[6][0].promoted).toBe(true);
    expect(state.gameGrid[6][0].selected).toBe(false);
    expect(state.phaseTwo).toBe(false);
  });

  it('demotes a promoted piece on the next same-square click', () => {
    let state = boardReducer(undefined, selectGame('shogi'));
    state = boardReducer(state, buildSyncGrid());
    state = boardReducer(state, movePiece('sqr6-0'));
    state = boardReducer(state, movePiece('sqr6-0'));
    state = boardReducer(state, movePiece('sqr6-0'));
    state = boardReducer(state, movePiece('sqr6-0'));

    expect(state.gameGrid[6][0].piece).toBe('歩');
    expect(state.gameGrid[6][0].promoted).toBe(false);
    expect(state.phaseTwo).toBe(false);
  });

  it('keeps promoted status through moves and captures', () => {
    let state = boardReducer(undefined, selectGame('shogi'));
    state = boardReducer(state, buildSyncGrid());
    state = boardReducer(state, movePiece('sqr6-0'));
    state = boardReducer(state, movePiece('sqr6-0'));
    state = boardReducer(state, movePiece('sqr6-0'));
    state = boardReducer(state, movePiece('sqr5-0'));
    state = boardReducer(state, movePiece('sqr5-0'));
    state = boardReducer(state, movePiece('sqr2-0'));

    expect(state.gameGrid[2][0].piece).toBe('と');
    expect(state.gameGrid[2][0].promoted).toBe(true);
    expect(state.gameGrid[6][0].piece).toBe('');
    expect(state.gameGrid[5][0].piece).toBe('');
  });
});
