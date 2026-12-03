// puede que necesite una interface, pero no lo veo muy necesario
// reversi y tictactoe se repiten sin necesidad
// separar función pointer

const squareColors = {
  chess: {
    base: ['bg-teal-900', 'bg-teal-900/60', 'bg-teal-600', 'bg-teal-200'],
    hover: ['bg-teal-800', 'bg-teal-800/60', 'bg-teal-500', 'bg-teal-100'],
  },
  checkers: {
    base: ['bg-cyan-900', 'bg-cyan-900/60', 'bg-cyan-600', 'bg-cyan-200'],
    hover: ['bg-cyan-800', 'bg-cyan-800/60', 'bg-cyan-500', 'bg-cyan-100'],
  },
  reversi: {
    base: [
      'bg-emerald-700',
      'bg-emerald-600',
      'bg-emerald-700',
      'bg-emerald-600',
    ],
    hover: [
      'bg-emerald-800',
      'bg-emerald-700',
      'bg-emerald-800',
      'bg-emerald-700',
    ],
  },
  'tic-tac-toe': {
    base: ['bg-stone-200', 'bg-stone-300', 'bg-stone-200', 'bg-stone-300'],
    hover: ['bg-stone-300', 'bg-stone-400', 'bg-stone-300', 'bg-stone-400'],
  },
  go: {
    base: ['bg-amber-200'],
    hover: ['bg-amber-300'],
  },
};
