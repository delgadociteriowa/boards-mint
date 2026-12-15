import { Grid, ReversiPieceType, SelectedGame } from '@/types/board';
import { model, models, Schema, Types } from 'mongoose';

export interface IBoard {
  owner: Types.ObjectId;
  selectedGame: SelectedGame;
  gameGrid: Grid;
  reversiNextPiece: ReversiPieceType;
}

const BoardSchema = new Schema<IBoard>(
  {
    owner: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    selectedGame: {
      type: String,
      required: true,
      enum: ['chess', 'checkers', 'reversi', 'tic-tac-toe', 'go', 'shogi'],
    },
    gameGrid: {
      type: [[Schema.Types.Mixed]],
      required: true,
    },
    reversiNextPiece: {
      type: String,
      enum: ['one', 'two'],
      default: 'two',
    },
  },
  {
    timestamps: true,
  },
);

const Board = models.Board || model<IBoard>('Board', BoardSchema);

export default Board;
