import { SelectedGame, Square } from '@/types/board';

interface ColorsType {
  chess: string[];
  checkers: string[];
  reversi: string[];
  'tic-tac-toe': string[];
  go: string[];
}

const gameColors: ColorsType = {
  chess: ['bg-teal-900', 'bg-teal-900/60', 'bg-teal-600', 'bg-teal-200'],
  checkers: ['bg-cyan-900', 'bg-cyan-900/60', 'bg-cyan-600', 'bg-cyan-200'],
  reversi: [
    'bg-emerald-700',
    'bg-emerald-600',
    'bg-emerald-700',
    'bg-emerald-600',
  ],
  'tic-tac-toe': [
    'bg-stone-200',
    'bg-stone-300',
    'bg-stone-200',
    'bg-stone-300',
  ],
  go: ['bg-amber-200'],
};

const gameColorsHover: ColorsType = {
  chess: [
    'hover:bg-teal-800',
    'hover:bg-teal-800/60',
    'hover:bg-teal-500',
    'hover:bg-teal-100',
  ],
  checkers: [
    'hover:bg-cyan-800',
    'hover:bg-cyan-800/60',
    'hover:bg-cyan-500',
    'hover:bg-cyan-100',
  ],
  reversi: [
    'hover:bg-emerald-800',
    'hover:bg-emerald-700',
    'hover:bg-emerald-800',
    'hover:bg-emerald-700',
  ],
  'tic-tac-toe': [
    'hover:bg-stone-300',
    'hover:bg-stone-400',
    'hover:bg-stone-300',
    'hover:bg-stone-400',
  ],
  go: ['hover:bg-amber-300'],
};

export const createSquareStyle = (
  cell: Square,
  game: SelectedGame,
  secondPhase: boolean,
): string => {
  if (game === '') return '';

  const [row, col] = cell.id.replace('sqr', '').split('-');
  const selectedGameSet = gameColors[game];
  const selectedGameHoverSet = gameColorsHover[game];

  let color = '';
  let pointer = '';

  if (cell.selected) {
    color = 'bg-slate-400 hover:bg-slate-500';
  } else if (game === 'go') {
    color = `${selectedGameSet[0]} ${selectedGameHoverSet[0]}`;
  } else if (game === 'reversi' || game === 'tic-tac-toe') {
    const colorIndex = (Number(row) + Number(col)) % 2;
    color = `${selectedGameSet[colorIndex]} ${selectedGameHoverSet[colorIndex]}`;
  } else {
    if (row === '0' || row === '11') {
      color =
        Number(col) % 2 === 0
          ? `${selectedGameSet[1]} ${selectedGameHoverSet[1]}`
          : `${selectedGameSet[0]} ${selectedGameHoverSet[0]}`;
    }

    if (row === '1' || row === '10') {
      color =
        Number(col) % 2 === 0
          ? `${selectedGameSet[0]} ${selectedGameHoverSet[0]}`
          : `${selectedGameSet[1]} ${selectedGameHoverSet[1]}`;
    }

    if (Number(row) >= 2 && Number(row) <= 9) {
      if (Number(row) % 2 === 0) {
        color =
          Number(col) % 2 === 0
            ? `${selectedGameSet[3]} ${selectedGameHoverSet[3]}`
            : `${selectedGameSet[2]} ${selectedGameHoverSet[2]}`;
      } else {
        color =
          Number(col) % 2 === 0
            ? `${selectedGameSet[2]} ${selectedGameHoverSet[2]}`
            : `${selectedGameSet[3]} ${selectedGameHoverSet[3]}`;
      }
    }
  }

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

  let squareStyle = `${color} ${pointer}`;
  return squareStyle;
};

export const createPieceStyle = (cell: Square, game: SelectedGame): string => {
  if (game === 'chess') {
    return `w-[75%] h-[75%] ${
      cell.pieceType === 'one' ? 'text-stone-800' : 'text-stone-50'
    } drop-shadow-sm`;
  }

  if (game === 'tic-tac-toe') {
    return `w-[70%] h-[70%] ${
      cell.pieceType === 'one' ? 'text-rose-600' : 'text-cyan-600'
    }`;
  }

  if (cell.piece.includes('genericPiece')) {
    if (game === 'reversi') {
      return `${cell.pieceType === 'one' ? 'bg-white' : 'bg-stone-950'} relative w-[70%] h-[70%] rounded-full`;
    }
    if (game === 'go') {
      return `${cell.pieceType === 'one' ? 'bg-stone-950' : 'bg-stone-50'} relative z-10 w-[78%] h-[78%] rounded-full`;
    }
    return `${cell.pieceType.includes('one') ? 'checker-p2' : 'checker-p1'} checker-piece`;
  }
  return `${cell.pieceType === 'one' ? 'text-stone-800' : 'text-stone-50'} piece__size select-none [text-shadow:2px_2px_4px_rgba(0,0,0,0.3)]`;
};
