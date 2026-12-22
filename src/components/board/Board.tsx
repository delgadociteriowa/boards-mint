'use client';

import useChessMoveAnimation from '@/app/hooks/useChessMoveAnimation';
import { Grid, SelectedGame, Square } from '@/types/board';
import { createPieceStyle, createSquareStyle } from '@/utils/uiSquare';
import BoardSquare from './BoardSquare';

interface BoardProps {
  selectedGame: SelectedGame;
  gameGrid: Grid;
  phaseTwo: boolean;
  handleClickSqr: (cell: Square) => void;
}

const Board = ({
  selectedGame,
  gameGrid,
  phaseTwo,
  handleClickSqr,
}: BoardProps) => {
  const chessAnimation = useChessMoveAnimation({
    gameGrid,
    phaseTwo,
  });

  const handleSquareClick = (cell: Square) => {
    if (selectedGame === 'chess') {
      chessAnimation.handleSquareClick(cell, handleClickSqr);
      return;
    }

    handleClickSqr(cell);
  };

  return (
    <div
      ref={selectedGame === 'chess' ? chessAnimation.boardRef : null}
      className={`
        board-ui
        ${selectedGame === 'chess' ? 'board-ui-general chess-bg-color board-areas' : ''}
        ${selectedGame === 'checkers' ? 'board-ui-general checkers-bg-color board-areas' : ''}
        ${selectedGame === 'reversi' ? 'board-ui-general reversi-bg-color board-areas-reversi' : ''}
        ${selectedGame === 'tic-tac-toe' ? 'board-ui-general board-areas-tictactoe' : ''}
        ${selectedGame === 'go' ? 'board-areas-go' : ''}
        ${selectedGame === 'shogi' ? 'board-areas-shogi' : ''} `}
    >
      {gameGrid.map((row) =>
        row.map((cell) => {
          const squareStyle = createSquareStyle(cell, selectedGame, phaseTwo);
          const pieceStyle = createPieceStyle(cell, selectedGame);
          return (
            <BoardSquare
              key={cell.id}
              cell={cell}
              squareStyle={squareStyle}
              pieceStyle={pieceStyle}
              selectedGame={selectedGame}
              onClickPiece={handleSquareClick}
            />
          );
        }),
      )}
    </div>
  );
};

export default Board;
