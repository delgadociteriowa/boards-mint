'use client';

import { Grid, Square } from '@/types/board';
import { useLayoutEffect, useRef } from 'react';

interface ChessPieceSnapshot {
  element: SVGElement;
  rect: DOMRect;
}

interface UseChessMoveAnimationProps {
  gameGrid: Grid;
  phaseTwo: boolean;
}

const useChessMoveAnimation = ({
  gameGrid,
  phaseTwo,
}: UseChessMoveAnimationProps) => {
  const boardRef = useRef<HTMLDivElement>(null);
  const previousGridRef = useRef<Grid | null>(null);
  const previousPhaseTwoRef = useRef(false);
  const pieceSnapshotsRef = useRef(new Map<string, ChessPieceSnapshot>());
  const animationCleanupRef = useRef<(() => void) | null>(null);
  const pendingDestinationRef = useRef<string | null>(null);

  const handleSquareClick = (
    cell: Square,
    handleClickSqr: (cell: Square) => void,
  ) => {
    if (phaseTwo) {
      pendingDestinationRef.current = cell.id;
    }

    handleClickSqr(cell);
  };

  useLayoutEffect(() => {
    const previousGrid = previousGridRef.current;

    const previousCells = new Map(
      previousGrid?.flat().map((cell) => [cell.id, cell]) ?? [],
    );

    if (
      previousGrid &&
      previousPhaseTwoRef.current &&
      !phaseTwo &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const source = previousGrid.flat().find((cell) => cell.selected);

      if (source?.piece) {
        const destinationId = pendingDestinationRef.current;

        const destination =
          destinationId && destinationId !== source.id
            ? gameGrid
                .flat()
                .find(
                  (cell) =>
                    cell.id === destinationId &&
                    cell.piece === source.piece &&
                    cell.pieceType === source.pieceType,
                )
            : undefined;

        const sourceSnapshot = pieceSnapshotsRef.current.get(source.id);

        const getPieceElement = (cellId: string) => {
          const square = boardRef.current?.querySelector<HTMLElement>(
            `[data-testid="${cellId}"]`,
          );

          return square?.querySelector<SVGElement>(
            'svg.chess-piece-white, svg.chess-piece-black',
          );
        };

        if (destination && sourceSnapshot) {
          const animations: Animation[] = [];
          const clones: SVGElement[] = [];

          const hiddenPieces: Array<{
            element: SVGElement;
            visibility: string;
          }> = [];

          const animatePiece = (
            snapshot: ChessPieceSnapshot | undefined,
            destinationId: string,
          ) => {
            const target = getPieceElement(destinationId);

            if (!snapshot || !target || !target.animate) return;

            const targetRect = target.getBoundingClientRect();

            const clone = snapshot.element.cloneNode(true) as SVGElement;

            clone.setAttribute('aria-hidden', 'true');
            clone.removeAttribute('aria-label');

            Object.assign(clone.style, {
              position: 'fixed',
              left: `${snapshot.rect.left}px`,
              top: `${snapshot.rect.top}px`,
              width: `${snapshot.rect.width}px`,
              height: `${snapshot.rect.height}px`,
              margin: '0',
              visibility: 'visible',
              pointerEvents: 'none',
              zIndex: '2147483647',
              transformOrigin: 'top left',
            });

            document.body.appendChild(clone);

            const animation = clone.animate(
              [
                { transform: 'translate3d(0, 0, 0)' },
                {
                  transform: `translate3d(
                    ${targetRect.left - snapshot.rect.left}px,
                    ${targetRect.top - snapshot.rect.top}px,
                    0
                  )`,
                },
              ],
              {
                duration: 420,
                easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
                fill: 'forwards',
              },
            );

            clones.push(clone);
            animations.push(animation);

            hiddenPieces.push({
              element: target,
              visibility: target.style.visibility,
            });

            target.style.visibility = 'hidden';
          };

          animatePiece(sourceSnapshot, destination.id);

          const capturedPiece = previousCells.get(destination.id);

          if (capturedPiece?.piece) {
            const capturedSnapshot = pieceSnapshotsRef.current.get(
              destination.id,
            );

            const discardDestination = gameGrid.flat().find((cell) => {
              const row = Number(cell.id.replace('sqr', '').split('-')[0]);

              return (
                [0, 1, 10, 11].includes(row) &&
                cell.piece === capturedPiece.piece &&
                cell.pieceType === capturedPiece.pieceType &&
                previousCells.get(cell.id)?.piece === ''
              );
            });

            if (discardDestination) {
              animatePiece(capturedSnapshot, discardDestination.id);
            }
          }

          if (animations.length) {
            let cleanedUp = false;

            const cleanup = () => {
              if (cleanedUp) return;
              cleanedUp = true;

              animations.forEach((animation) => animation.cancel());
              clones.forEach((clone) => clone.remove());

              hiddenPieces.forEach(({ element, visibility }) => {
                element.style.visibility = visibility;
              });

              if (animationCleanupRef.current === cleanup) {
                animationCleanupRef.current = null;
              }
            };

            animationCleanupRef.current = cleanup;

            void Promise.all(
              animations.map((animation) =>
                animation.finished.catch(() => undefined),
              ),
            ).then(cleanup);
          }
        }
      }
    }

    if (previousPhaseTwoRef.current && !phaseTwo) {
      pendingDestinationRef.current = null;
    }

    previousGridRef.current = gameGrid;
    previousPhaseTwoRef.current = phaseTwo;

    pieceSnapshotsRef.current = new Map(
      gameGrid.flat().flatMap((cell) => {
        const square = boardRef.current?.querySelector<HTMLElement>(
          `[data-testid="${cell.id}"]`,
        );

        const element = square?.querySelector<SVGElement>(
          'svg.chess-piece-white, svg.chess-piece-black',
        );

        return element
          ? [
              [
                cell.id,
                {
                  element: element.cloneNode(true) as SVGElement,
                  rect: element.getBoundingClientRect(),
                },
              ],
            ]
          : [];
      }),
    );

    return () => animationCleanupRef.current?.();
  }, [gameGrid, phaseTwo]);

  return {
    boardRef,
    handleSquareClick,
  };
};

export default useChessMoveAnimation;
