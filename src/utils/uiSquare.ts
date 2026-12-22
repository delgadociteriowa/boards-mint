import { SelectedGame, Square } from '@/types/board';

const squareColors = {
  chessEven: 'chess-square-color-even',
  chessOdd: 'chess-square-color-odd',
  chessDiscard: 'chess-discard-color',
  checkersEven: 'checkers-square-color-even',
  checkersOdd: 'checkers-square-color-odd',
  checkersDiscard: 'checkers-discard-color',
  reversi: 'reversi-square-color',
  tictactoe: 'tictactoe-square-color',
  go: 'go-square-color',
};

export const createSquareStyle = (
  cell: Square,
  game: SelectedGame,
  secondPhase: boolean,
): string => {
  const [row, col] = cell.id.replace('sqr', '').split('-');

  let color = '';

  let pointer = '';

  let selectedSqr = '';

  if (cell.selected) {
    selectedSqr = 'selected-sqr';
  }

  if (game === 'go') {
    color = `${squareColors.go}`;
  } else if (game === 'reversi') {
    color = `${squareColors.reversi}`;
  } else if (game === 'tic-tac-toe') {
    color = `${squareColors.tictactoe}`;
  } else if (game === 'chess') {
    if (row === '0' || row === '1' || row === '10' || row === '11') {
      color = `${squareColors.chessDiscard}`;
    }
    // colores de el espacio de juego.
    if (Number(row) >= 2 && Number(row) <= 9) {
      if (Number(row) % 2 === 0) {
        color =
          Number(col) % 2 === 0
            ? `${squareColors.chessEven}`
            : `${squareColors.chessOdd}`;
      } else {
        color =
          Number(col) % 2 === 0
            ? `${squareColors.chessOdd}`
            : `${squareColors.chessEven}`;
      }
    }
  } else if (game === 'checkers') {
    if (row === '0' || row === '1' || row === '10' || row === '11') {
      color = `${squareColors.checkersDiscard}`;
    }
    // colores de el espacio de juego.
    if (Number(row) >= 2 && Number(row) <= 9) {
      if (Number(row) % 2 === 0) {
        color =
          Number(col) % 2 === 0
            ? `${squareColors.checkersEven}`
            : `${squareColors.checkersOdd}`;
      } else {
        color =
          Number(col) % 2 === 0
            ? `${squareColors.checkersOdd}`
            : `${squareColors.checkersEven}`;
      }
    }
  }

  // acá se decide el pointer
  if (
    game === 'reversi' ||
    game === 'tic-tac-toe' ||
    game === 'go' ||
    secondPhase
  ) {
    pointer = 'cursor-pointer';
  } else if (!secondPhase) {
    pointer = cell.piece ? 'cursor-pointer' : '';
  }

  // se retorna el color y el pointer, cuando se puede retornar solo el color y en otra el pointer
  let squareStyle = `${color} ${pointer} ${selectedSqr}`;
  return squareStyle;
};

// crea el estilo de cada pieza del grid
export const createPieceStyle = (cell: Square, game: SelectedGame): string => {
  if (game === 'shogi') {
    return `shogi-piece ${cell.pieceType === 'two' ? 'shogi-piece-rotated' : ''} ${
      cell.promoted ? 'shogi-piece-promoted' : ''
    }`;
  }

  if (game === 'chess') {
    return `w-[75%] h-[75%] ${
      cell.pieceType === 'one' ? 'chess-piece-black' : 'chess-piece-white'
    } drop-shadow-sm`;
  }

  if (game === 'tic-tac-toe') {
    return `w-[70%] h-[70%] ${
      cell.pieceType === 'one' ? 'text-rose-600' : 'text-cyan-600'
    }`;
  }

  if (cell.piece.includes('genericPiece')) {
    if (game === 'reversi') {
      return `${cell.pieceType === 'one' ? 'reversi-white' : 'reversi-black'} reversi-piece`;
    }
    if (game === 'go') {
      return `${cell.pieceType === 'one' ? 'go-black' : 'go-white'} go-piece`;
    }
    return `${cell.pieceType.includes('one') ? 'checker-p2' : 'checker-p1'} checker-piece`;
  }

  return `${cell.pieceType === 'one' ? 'text-stone-800' : 'text-stone-50'} piece__size select-none [text-shadow:2px_2px_4px_rgba(0,0,0,0.3)]`;
};
