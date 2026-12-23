import { SelectedGame, StoneMode } from '@/types/board';
import {
  CircleHelp,
  Globe,
  GlobeOff,
  LogOut,
  QrCode,
  RotateCcw,
  Save,
} from 'lucide-react';

interface ToolbarActionsProps {
  selectedGame: SelectedGame;
  stoneMode: StoneMode;
  onCycleStoneMode: () => void;
  session: boolean;
  roomId: string | null;
  socketActive: boolean;
  phaseTwo: boolean;
  shareDelay: boolean;
  activeToast: boolean;
  updatedAt: string | null;
  saving: boolean;
  onSave: () => void;
  onToggleOnline: () => void;
  onOpenQr: () => void;
  onRestart: () => void;
  onLeaveRoom: () => void;
  onOpenHelp: () => void;
}

const ToolbarActions = ({
  selectedGame,
  stoneMode,
  onCycleStoneMode,
  session,
  roomId,
  socketActive,
  phaseTwo,
  shareDelay,
  activeToast,
  updatedAt,
  saving,
  onSave,
  onToggleOnline,
  onOpenQr,
  onRestart,
  onLeaveRoom,
  onOpenHelp,
}: ToolbarActionsProps) => {
  const stoneModeLabel =
    stoneMode === 'alternating'
      ? 'alternating'
      : stoneMode === 'one'
        ? 'white'
        : 'black';

  return (
    <div className='toolsbar-main'>
      {session && !roomId && (
        <>
          <button
            title='Save game'
            className='toolsbar-btn'
            onClick={onSave}
            disabled={activeToast}
          >
            <Save className='w-5 h-5' />
          </button>

          <button
            title={socketActive ? 'Go offline' : 'Online game'}
            className='toolsbar-btn'
            onClick={onToggleOnline}
            disabled={phaseTwo || shareDelay || activeToast}
          >
            {socketActive ? (
              <GlobeOff className='w-5 h-5' />
            ) : (
              <Globe className='w-5 h-5' />
            )}
          </button>

          {socketActive && (
            <button
              title='Share game'
              className='toolsbar-btn'
              onClick={onOpenQr}
              disabled={activeToast}
            >
              <QrCode className='w-5 h-5' />
            </button>
          )}

          {updatedAt && (
            <span className='toolsbar-saved-status'>
              {saving ? 'Saving...' : `Last Saved: ${updatedAt}`}
            </span>
          )}
        </>
      )}

      {!roomId && (
        <button
          title='Restart game'
          className='toolsbar-btn'
          disabled={activeToast}
          onClick={onRestart}
        >
          <RotateCcw className='w-5 h-5' />
        </button>
      )}

      {roomId && (
        <button
          title='Leave game'
          className='toolsbar-btn'
          onClick={onLeaveRoom}
          disabled={activeToast}
        >
          <LogOut className='w-5 h-5' />
        </button>
      )}

      {(selectedGame === 'go' || selectedGame === 'reversi') && (
        <button
          type='button'
          title={`Stone mode: ${stoneModeLabel}`}
          aria-label={`Stone mode: ${stoneModeLabel}`}
          className='toolsbar-btn'
          onClick={onCycleStoneMode}
        >
          <span
            aria-hidden='true'
            style={{
              display: 'block',
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              background:
                stoneMode === 'alternating'
                  ? 'linear-gradient(to right, #f5f5f4 50%, #292524 50%)'
                  : stoneMode === 'one'
                    ? '#f5f5f4'
                    : '#292524',
            }}
          />
        </button>
      )}

      <button
        title='Help'
        className='toolsbar-btn'
        onClick={onOpenHelp}
        disabled={activeToast}
      >
        <CircleHelp className='w-10 h-10' />
      </button>
    </div>
  );
};

export default ToolbarActions;
