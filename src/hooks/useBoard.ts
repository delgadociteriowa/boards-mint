'use client';
import {
  buildSyncGrid,
  closeGame,
  flipPiece,
  movePiece,
  selectGame,
  setChangeFromSocket,
} from '@/state/board/boardSlice';
import { getBoard } from '@/state/board/boardThunks';
import { useAppDispatch, useAppSelector } from '@/state/hooks';
import { SelectedGame, Square } from '@/types/board';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';

export const useBoard = (selectedGame: SelectedGame) => {
  const searchParams = useSearchParams();
  const queryParamId = useRef(searchParams.get('id') || '').current;
  const router = useRouter();
  const { id, gameGrid, phaseTwo, loading, error } = useAppSelector(
    (state) => state.board,
  );
  const dispatch = useAppDispatch();
  const isMoveLike =
    selectedGame === 'chess' ||
    selectedGame === 'checkers' ||
    selectedGame === 'shogi';

  // Si no hay qpid hacer un board normal, cuando si hay lo pide.
  useEffect(() => {
    dispatch(selectGame(selectedGame));
    if (!queryParamId) {
      dispatch(buildSyncGrid());
    } else {
      dispatch(getBoard(queryParamId));
    }

    return () => {
      dispatch(closeGame());
    };
  }, [queryParamId, selectedGame, dispatch]);

  // genera el queryparamid y lo coloca en el url
  useEffect(() => {
    if (!queryParamId && id) {
      const params = new URLSearchParams(searchParams.toString());
      params.set('id', id);
      router.replace(`?${params.toString()}`);
    }
  }, [queryParamId, id]);

  const handleClickSqr = (cell: Square) => {
    if (isMoveLike) {
      if (!phaseTwo && !cell.piece) {
        return;
      }
      dispatch(movePiece(cell.id));
    } else {
      dispatch(flipPiece(cell.id));
    }

    dispatch(setChangeFromSocket(false));
  };

  return {
    queryParamId,
    selectedGame,
    gameGrid,
    phaseTwo,
    loading,
    error,
    handleClickSqr,
  };
};
