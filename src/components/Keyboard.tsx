import React, { useEffect } from 'react';
import { TileStatus } from '../types';
import { Delete, CornerDownLeft } from 'lucide-react';
import { sound } from '../utils/audio';

interface KeyboardProps {
  keyStatuses: Record<string, TileStatus>;
  onChar: (char: string) => void;
  onDelete: () => void;
  onEnter: () => void;
  disabled?: boolean;
}

const KEYS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'DELETE'],
];

export const Keyboard: React.FC<KeyboardProps> = ({
  keyStatuses,
  onChar,
  onDelete,
  onEnter,
  disabled = false,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (disabled) return;
      if (e.key === 'Enter') {
        onEnter();
      } else if (e.key === 'Backspace') {
        onDelete();
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        onChar(e.key.toUpperCase());
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onChar, onDelete, onEnter, disabled]);

  const getKeyClass = (key: string) => {
    const status = keyStatuses[key];
    if (status === 'correct') {
      return 'bg-[#3DAA6D] text-white hover:bg-[#32925c] border-[#3DAA6D]';
    }
    if (status === 'present') {
      return 'bg-[#F2A93B] text-white hover:bg-[#e0982d] border-[#F2A93B]';
    }
    if (status === 'absent') {
      return 'bg-[#D8D5CC] text-[#6E6C8A] border-[#C8C5BC] opacity-60';
    }
    return 'bg-white text-[#2B2A4C] hover:bg-[#F4F1EA] border-[#E9E6DC] active:bg-[#EAE6DC]';
  };

  const handleKeyClick = (key: string) => {
    if (disabled) return;
    sound.playKeyClick();
    if (key === 'ENTER') {
      onEnter();
    } else if (key === 'DELETE') {
      onDelete();
    } else {
      onChar(key);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col gap-1 sm:gap-1.5 px-0.5 sm:px-1 py-2 select-none touch-manipulation">
      {KEYS.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center gap-0.5 sm:gap-1.5 w-full">
          {row.map((key) => {
            const isSpecial = key === 'ENTER' || key === 'DELETE';
            const keyClass = getKeyClass(key);

            return (
              <button
                key={key}
                type="button"
                disabled={disabled}
                onClick={() => handleKeyClick(key)}
                className={`flex items-center justify-center font-display font-bold text-sm sm:text-base rounded-lg sm:rounded-xl border transition-all duration-150 shadow-2xs touch-none ${
                  isSpecial
                    ? 'px-1 sm:px-3 h-12 sm:h-13 flex-[1.5] max-w-[62px] sm:max-w-[76px] text-xs'
                    : 'h-12 sm:h-13 flex-1 max-w-[36px] sm:max-w-[44px] min-w-[28px]'
                } ${keyClass} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer active:scale-95'}`}
              >
                {key === 'ENTER' ? (
                  <span className="flex items-center gap-0.5 text-[10px] sm:text-xs font-sans font-bold uppercase tracking-tight">
                    <CornerDownLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> <span className="hidden xs:inline">Enter</span>
                  </span>
                ) : key === 'DELETE' ? (
                  <Delete className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2]" />
                ) : (
                  key
                )}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
};
