import { fireEvent, render } from '@testing-library/react';
import { buildGameGrid } from '@/state/board/boardSetup';
import { Grid, Square } from '@/types/board';
import Board from './Board';

describe('Go board star points', () => {
  it('renders the nine classic star points at the requested coordinates', () => {
    const { container } = render(
      <Board
        selectedGame='go'
        gameGrid={buildGameGrid('go')}
        phaseTwo={false}
        handleClickSqr={jest.fn()}
      />,
    );
    const starPoints = Array.from(
      container.querySelectorAll('.go-star-point'),
    );
    const starPointSquareIds = starPoints
      .map((point) => point.parentElement?.getAttribute('data-testid'))
      .sort();
    const expectedSquareIds = [
      [4, 4],
      [10, 4],
      [16, 4],
      [4, 10],
      [10, 10],
      [16, 10],
      [4, 16],
      [10, 16],
      [16, 16],
    ]
      .map(([column, row]) => `sqr${row - 1}-${column - 1}`)
      .sort();

    expect(starPoints).toHaveLength(9);
    expect(starPointSquareIds).toEqual(expectedSquareIds);
  });
});

describe('Chess move animations', () => {
  const originalMatchMedia = Object.getOwnPropertyDescriptor(
    window,
    'matchMedia',
  );
  const originalAnimate = Object.getOwnPropertyDescriptor(
    SVGElement.prototype,
    'animate',
  );

  afterEach(() => {
    if (originalMatchMedia) {
      Object.defineProperty(window, 'matchMedia', originalMatchMedia);
    } else {
      delete (window as Partial<Window>).matchMedia;
    }

    if (originalAnimate) {
      Object.defineProperty(SVGElement.prototype, 'animate', originalAnimate);
    } else {
      delete (SVGElement.prototype as Partial<SVGElement>).animate;
    }
  });

  it('animates both the moved and captured piece above the board', () => {
    const animate = jest.fn(
      () =>
        ({
          finished: new Promise<AnimationPlaybackEvent>(() => {}),
          cancel: jest.fn(),
        }) as unknown as Animation,
    );
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: jest.fn().mockReturnValue({ matches: false }),
    });
    Object.defineProperty(SVGElement.prototype, 'animate', {
      configurable: true,
      value: animate,
    });

    const sourceId = 'sqr3-0';
    const destinationId = 'sqr4-0';
    const discardId = 'sqr10-0';
    const initialGrid: Grid = buildGameGrid('chess').map((row) =>
      row.map((cell): Square =>
        cell.id === destinationId
          ? { ...cell, piece: '♟', pieceType: 'two' }
          : cell,
      ),
    );
    const sourcePiece = initialGrid.flat().find((cell) => cell.id === sourceId)!;
    const capturedPiece = initialGrid
      .flat()
      .find((cell) => cell.id === destinationId)!;
    const selectedGrid: Grid = initialGrid.map((row) =>
      row.map((cell): Square =>
        cell.id === sourceId ? { ...cell, selected: true } : cell,
      ),
    );
    const movedGrid: Grid = selectedGrid.map((row) =>
      row.map((cell): Square => {
        if (cell.id === sourceId) {
          return { ...cell, piece: '', pieceType: '', selected: false };
        }
        if (cell.id === destinationId) {
          return {
            ...cell,
            piece: sourcePiece.piece,
            pieceType: sourcePiece.pieceType,
          };
        }
        if (cell.id === discardId) {
          return {
            ...cell,
            piece: capturedPiece.piece,
            pieceType: capturedPiece.pieceType,
          };
        }
        return cell;
      }),
    );

    const props = {
      selectedGame: 'chess' as const,
      handleClickSqr: jest.fn(),
    };
    const { container, rerender } = render(
      <Board {...props} gameGrid={initialGrid} phaseTwo={false} />,
    );

    rerender(
      <Board {...props} gameGrid={selectedGrid} phaseTwo={true} />,
    );
    fireEvent.click(
      container.querySelector(`[data-testid="${destinationId}"]`)!,
    );
    rerender(<Board {...props} gameGrid={movedGrid} phaseTwo={false} />);

    expect(animate).toHaveBeenCalledTimes(2);
    expect(
      document.body.querySelectorAll('svg[aria-hidden="true"]'),
    ).toHaveLength(2);
    expect(
      document.body.querySelectorAll(
        'svg.chess-piece-black[aria-hidden="true"]',
      ),
    ).toHaveLength(1);
    expect(
      document.body.querySelectorAll(
        'svg.chess-piece-white[aria-hidden="true"]',
      ),
    ).toHaveLength(1);
    expect(
      container.querySelector<SVGElement>(
        `[data-testid="${destinationId}"] svg`,
      )?.style.visibility,
    ).toBe('hidden');
    expect(
      container.querySelector<SVGElement>(
        `[data-testid="${discardId}"] svg`,
      )?.style.visibility,
    ).toBe('hidden');
    expect(
      Array.from(
        document.body.querySelectorAll<SVGElement>(
          'svg[aria-hidden="true"]',
        ),
      ).every((piece) => piece.style.zIndex === '2147483647'),
    ).toBe(true);
  });
});
