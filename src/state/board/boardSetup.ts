import {
  Grid,
  Piece,
  PieceByType,
  SelectedGame,
  SelectedSquare,
  Square,
} from '../../types/board';

// Builders

const buildGameGrid = (selectedGame: SelectedGame): Grid => {
  switch (selectedGame) {
    case 'chess':
      return buildChessGrid();

    case 'checkers':
      return buildCheCkersGrid();

    case 'shogi':
      return buildShogiGrid();

    case 'reversi':
      return buildReversiGrid();

    case 'tic-tac-toe':
      return buildTicTacToeGrid();

    case 'go':
      return buildGoGrid();

    default:
      return [];
  }
};

const buildChessGrid = (): Grid => {
  const rows = 12;
  const columns = 8;

  const placePiece = (row: number, col: number): PieceByType => {
    const chessPieces: Piece[] = ['♜', '♞', '♝', '♛', '♚', '♝', '♞', '♜'];
    const chessPiece: Piece = chessPieces[col];

    switch (row) {
      case 2:
        return { piece: chessPiece, type: 'one' };
      case 3:
        return { piece: '♟', type: 'one' };
      case 8:
        return { piece: '♟', type: 'two' };
      case 9:
        return { piece: chessPiece, type: 'two' };
      default:
        return { piece: '', type: '' };
    }
  };

  return Array(rows)
    .fill(null)
    .map((_, rowIndex) =>
      Array(columns)
        .fill(null)
        .map((_, colIndex) => {
          const playerPiece = placePiece(rowIndex, colIndex);

          return {
            id: `sqr${rowIndex}-${colIndex}`,
            piece: playerPiece.piece,
            pieceType: playerPiece.type,
            selected: false,
          };
        }),
    );
};

const buildCheCkersGrid = (): Grid => {
  const rows = 12;
  const columns = 8;

  const placePiece = (row: number, col: number): PieceByType => {
    const isEvenCol = (col + 1) % 2 === 0;

    if ([2, 3, 4].includes(row)) {
      const valid = row === 3 ? !isEvenCol : isEvenCol;
      return valid
        ? { piece: 'genericPiece', type: 'one' }
        : { piece: '', type: '' };
    }

    if ([7, 8, 9].includes(row)) {
      const valid = row === 8 ? isEvenCol : !isEvenCol;
      return valid
        ? { piece: 'genericPiece', type: 'two' }
        : { piece: '', type: '' };
    }

    return { piece: '', type: '' };
  };

  return Array(rows)
    .fill(null)
    .map((_, rowIndex) =>
      Array(columns)
        .fill(null)
        .map((_, colIndex) => {
          const playerPiece = placePiece(rowIndex, colIndex);

          return {
            id: `sqr${rowIndex}-${colIndex}`,
            piece: playerPiece.piece,
            pieceType: playerPiece.type,
            selected: false,
          };
        }),
    );
};

const buildShogiGrid = (): Grid => {
  const topBackRank: Piece[] = [
    '香',
    '桂',
    '銀',
    '金',
    '王',
    '金',
    '銀',
    '桂',
    '香',
  ];
  const bottomBackRank: Piece[] = [
    '香',
    '桂',
    '銀',
    '金',
    '玉',
    '金',
    '銀',
    '桂',
    '香',
  ];

  return Array.from({ length: 9 }, (_, rowIndex) =>
    Array.from({ length: 9 }, (_, colIndex) => {
      let piece: Piece = '';
      let pieceType: PieceByType['type'] = '';

      if (rowIndex === 0) {
        piece = topBackRank[colIndex];
        pieceType = 'two';
      } else if (rowIndex === 1 && colIndex === 1) {
        piece = '飛';
        pieceType = 'two';
      } else if (rowIndex === 1 && colIndex === 7) {
        piece = '角';
        pieceType = 'two';
      } else if (rowIndex === 2) {
        piece = '歩';
        pieceType = 'two';
      } else if (rowIndex === 6) {
        piece = '歩';
        pieceType = 'one';
      } else if (rowIndex === 7 && colIndex === 1) {
        piece = '角';
        pieceType = 'one';
      } else if (rowIndex === 7 && colIndex === 7) {
        piece = '飛';
        pieceType = 'one';
      } else if (rowIndex === 8) {
        piece = bottomBackRank[colIndex];
        pieceType = 'one';
      }

      return {
        id: `sqr${rowIndex}-${colIndex}`,
        piece,
        pieceType,
        selected: false,
      };
    }),
  );
};

const buildReversiGrid = (): Grid => {
  const rows = 8;
  const columns = 8;
  const center = 3;

  return Array(rows)
    .fill(null)
    .map((_, rowIndex) =>
      Array(columns)
        .fill(null)
        .map((_, colIndex) => {
          const isCenter = rowIndex === center || rowIndex === center + 1;
          const isOccupied =
            isCenter && (colIndex === center || colIndex === center + 1);
          const isWhite =
            (rowIndex === center && colIndex === center + 1) ||
            (rowIndex === center + 1 && colIndex === center);

          return {
            id: `sqr${rowIndex}-${colIndex}`,
            piece: isOccupied ? 'genericPiece' : '',
            pieceType: isOccupied ? (isWhite ? 'one' : 'two') : '',
            selected: false,
            reversiFlipped: false,
          };
        }),
    );
};

const buildTicTacToeGrid = (): Grid =>
  Array(3)
    .fill(null)
    .map((_, rowIndex) =>
      Array(3)
        .fill(null)
        .map((_, colIndex) => ({
          id: `sqr${rowIndex}-${colIndex}`,
          piece: '',
          pieceType: '',
          selected: false,
          reversiFlipped: false,
        })),
    );

const buildGoGrid = (): Grid =>
  Array.from({ length: 19 }, (_, rowIndex) =>
    Array.from({ length: 19 }, (_, colIndex) => ({
      id: `sqr${rowIndex}-${colIndex}`,
      piece: '',
      pieceType: '',
      selected: false,
    })),
  );

// step-one chess-like move

const selectSqrGrid = (
  selectedSqr: SelectedSquare,
  currentGrid: Grid,
): Grid => {
  console.log('selectSqrGrid');
  const [row, col] = selectedSqr;
  return currentGrid.map((r, rIdx) =>
    rIdx === row
      ? r.map((c, cIdx) => (cIdx === col ? { ...c, selected: true } : c))
      : r,
  );
};

// step-two chess-like move

const targetedSelfGrid = (
  currentSelectedSqr: SelectedSquare,
  currentGrid: Grid,
): Grid => {
  console.log('targetedSelfGrid');
  const [row, col] = currentSelectedSqr;
  return currentGrid.map((r, rIdx) =>
    rIdx === row
      ? r.map((c, cIdx) => (cIdx === col ? { ...c, selected: false } : c))
      : r,
  );
};

const targetedEmptyGrid = (
  selectedEmptySqr: SelectedSquare,
  currentSelected: SelectedSquare,
  currentGrid: Grid,
): Grid => {
  const [emptyRow, emptyCell] = selectedEmptySqr;
  const [currentRow, currentCell] = currentSelected;

  if (currentRow === null || currentCell === null) return currentGrid;

  const currentPieceSelected: Square = currentGrid[currentRow][currentCell];

  return currentGrid.map((r, rIdx) => {
    // not target or origin
    if (rIdx !== emptyRow && rIdx !== currentRow) return r;

    return r.map((cell, cIdx) => {
      // target
      if (rIdx === emptyRow && cIdx === emptyCell) {
        return {
          ...cell,
          piece: currentPieceSelected.piece,
          pieceType: currentPieceSelected.pieceType,
          isKing: currentPieceSelected.isKing,
          promoted: currentPieceSelected.promoted,
          selected: false,
        };
      }

      // origin
      if (rIdx === currentRow && cIdx === currentCell) {
        return {
          ...cell,
          piece: '',
          pieceType: '',
          isKing: false,
          promoted: false,
          selected: false,
        };
      }

      return cell;
    });
  });
};

const targetedPieceGrid = (
  selectedFilledSqr: SelectedSquare,
  currentSelected: SelectedSquare,
  currentGrid: Grid,
): Grid => {
  console.log('targetedPieceGrid');
  // bench one
  const benchOneFree = currentGrid[1]
    .concat([...currentGrid[0], ...currentGrid[10], ...currentGrid[11]])
    .find((cell) => cell.piece === '');
  if (benchOneFree === undefined) return currentGrid;
  const [benchOneRow, benchOneCol] = benchOneFree.id
    .replace('sqr', '')
    .split('-')
    .map(Number);

  // bench two
  const benchTwoFree = currentGrid[10]
    .concat([...currentGrid[11], ...currentGrid[1], ...currentGrid[0]])
    .find((cell) => cell.piece === '');
  if (benchTwoFree === undefined) return currentGrid;
  const [benchTwoRow, benchTwoCol] = benchTwoFree.id
    .replace('sqr', '')
    .split('-')
    .map(Number);

  // target piece
  const [filledRow, filledCol] = selectedFilledSqr;
  if (filledRow === null || filledCol === null) return currentGrid;
  const pieceTargeted: Square = currentGrid[filledRow][filledCol];

  // to-move piece
  const [currentRow, currentCol] = currentSelected;
  if (currentRow === null || currentCol === null) return currentGrid;
  const currentPieceSelected: Square = currentGrid[currentRow][currentCol];

  return currentGrid.map((r, rIdx) => {
    if (
      rIdx !== filledRow &&
      rIdx !== currentRow &&
      rIdx !== benchOneRow &&
      rIdx !== benchTwoRow
    )
      return r;

    return r.map((cell, cIdx) => {
      // discard
      if (
        pieceTargeted.pieceType === 'one' &&
        rIdx === benchOneRow &&
        cIdx === benchOneCol
      ) {
        return {
          ...cell,
          piece: pieceTargeted.piece,
          pieceType: pieceTargeted.pieceType,
          isKing: pieceTargeted.isKing,
          promoted: pieceTargeted.promoted,
        };
      }

      if (
        pieceTargeted.pieceType === 'two' &&
        rIdx === benchTwoRow &&
        cIdx === benchTwoCol
      ) {
        return {
          ...cell,
          piece: pieceTargeted.piece,
          pieceType: pieceTargeted.pieceType,
          isKing: pieceTargeted.isKing,
          promoted: pieceTargeted.promoted,
        };
      }

      // move to target
      if (rIdx === filledRow && cIdx === filledCol) {
        return {
          ...cell,
          piece: currentPieceSelected.piece,
          pieceType: currentPieceSelected.pieceType,
          isKing: currentPieceSelected.isKing,
          promoted: currentPieceSelected.promoted,
        };
      }

      // empty origin
      if (rIdx === currentRow && cIdx === currentCol) {
        return {
          ...cell,
          piece: '',
          pieceType: '',
          isKing: false,
          promoted: false,
          selected: false,
        };
      }

      return cell;
    });
  });
};

// Exceptions

const benchesAreFilled = (grid: Grid): boolean => {
  const benchRows = [0, 1, 10, 11];

  return benchRows.every((rowIndex) =>
    grid[rowIndex].every((square) => square.piece !== ''),
  );
};

export {
  benchesAreFilled,
  buildGameGrid,
  selectSqrGrid,
  targetedEmptyGrid,
  targetedPieceGrid,
  targetedSelfGrid,
};
