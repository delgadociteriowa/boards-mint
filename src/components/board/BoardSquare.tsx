import { Square } from '@/types/board';
import {
  ChessBishop,
  ChessKing,
  ChessKnight,
  ChessPawn,
  ChessQueen,
  ChessRook,
  Circle as CircleIcon,
  X as XIcon,
} from 'lucide-react';

const goStarPointLines = [4, 10, 16];

interface BoardSquareProps {
  cell: Square;
  squareStyle: string;
  pieceStyle: string;
  selectedGame: string;
  onClickPiece: (cell: Square) => void;
}

const BoardSquare = ({
  cell,
  squareStyle,
  pieceStyle,
  selectedGame,
  onClickPiece,
}: BoardSquareProps) => {
  const chessIconProps = { className: pieceStyle, strokeWidth: 1.75 };
  const isTicTacToe = selectedGame === 'tic-tac-toe';
  const isChess = selectedGame === 'chess';
  const isGo = selectedGame === 'go';
  const isShogi = selectedGame === 'shogi';
  const [goRow, goColumn] = cell.id
    .replace('sqr', '')
    .split('-')
    .map(Number);
  const isGoStarPoint =
    isGo &&
    goStarPointLines.includes(goRow + 1) &&
    goStarPointLines.includes(goColumn + 1);

  return (
    <div
      data-testid={cell.id}
      className={`square-base ${!isGo && !isShogi && 'square-beautify'} ${squareStyle}`}
      style={{ gridArea: cell.id }}
      onClick={() => onClickPiece(cell)}
    >
      {isGoStarPoint && (
        <span aria-hidden='true' className='go-star-point' />
      )}
      {isTicTacToe && cell.pieceType === 'one' && (
        <XIcon aria-label='X' className={pieceStyle} strokeWidth={2.5} />
      )}
      {isTicTacToe && cell.pieceType === 'two' && (
        <CircleIcon
          aria-label='Circle'
          className={pieceStyle}
          strokeWidth={2.5}
        />
      )}
      {isChess && cell.piece === '♟' && (
        <ChessPawn {...chessIconProps} aria-label='Pawn' />
      )}
      {isChess && cell.piece === '♜' && (
        <ChessRook {...chessIconProps} aria-label='Rook' />
      )}
      {isChess && cell.piece === '♞' && (
        <ChessKnight {...chessIconProps} aria-label='Knight' />
      )}
      {isChess && cell.piece === '♝' && (
        <ChessBishop {...chessIconProps} aria-label='Bishop' />
      )}
      {isChess && cell.piece === '♛' && (
        <ChessQueen {...chessIconProps} aria-label='Queen' />
      )}
      {isChess && cell.piece === '♚' && (
        <ChessKing {...chessIconProps} aria-label='King' />
      )}
      {!isTicTacToe && !isChess && (!isShogi || cell.piece !== '') && (
        <div className={pieceStyle}>
          {isShogi ? cell.piece : cell.piece.length === 1 && cell.piece}
        </div>
      )}
      {selectedGame === 'checkers' && cell.isKing && (
        <ChessKing
          aria-label='King'
          className='checkers-crown'
          strokeWidth={2}
        />
      )}
    </div>
  );
};

export default BoardSquare;
