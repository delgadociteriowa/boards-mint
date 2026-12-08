import { render } from '@testing-library/react';
import { buildGameGrid } from '@/state/board/boardSetup';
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
