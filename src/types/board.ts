export type PieceType = 'one' | 'two' | '';
export type ReversiPieceType = 'one' | 'two';
export type StoneMode = 'alternating' | 'one' | 'two';
export type Piece =
  | '♟'
  | '♜'
  | '♞'
  | '♝'
  | '♛'
  | '♚'
  | '香'
  | '桂'
  | '銀'
  | '金'
  | '王'
  | '玉'
  | '飛'
  | '角'
  | '歩'
  | '杏'
  | '圭'
  | '全'
  | '馬'
  | '龍'
  | 'と'
  | 'genericPiece'
  | '';
export interface PieceByType {
  piece: Piece;
  type: PieceType;
}

export type SelectedGame =
  | 'chess'
  | 'checkers'
  | 'reversi'
  | 'tic-tac-toe'
  | 'go'
  | 'shogi'
  | '';
export type Grid = Square[][];
export type SelectedSquare = [number, number] | [null, null];

// TODO: empty: boolean
export interface Square {
  id: string;
  piece: Piece;
  pieceType: PieceType;
  selected: boolean;
  isKing?: boolean;
  promoted?: boolean;
  flipped?: boolean;
}

export interface BoardStateType {
  id: string;
  owner: string;
  selectedGame: SelectedGame;
  stoneMode: StoneMode;
  gameGrid: Grid;
  selectedSqr: SelectedSquare;
  phaseTwo: boolean;
  loading: boolean;
  saving: boolean;
  error: string | null;
  createdAt: string;
  updatedAt: string;
  socketActive: boolean;
  shareDelay: boolean;
  socketHost: string;
  socketGuest: string;
  changeFromSocket: boolean;
}

// activar/desactivar save sin depender de saveEnabled:boolean
