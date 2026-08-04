import React from 'react';
import { TileStatus } from '../types';
import { Check, Circle } from 'lucide-react';

interface TileProps {
  letter?: string;
  status?: TileStatus;
  isCurrentRow?: boolean;
  animateFlipDelayMs?: number;
  isVaultNotch?: boolean;
}

export const Tile: React.FC<TileProps> = ({
  letter = '',
  status = 'empty',
  isCurrentRow = false,
  animateFlipDelayMs = 0,
  isVaultNotch = false,
}) => {
  let bgStyle = 'bg-white border-2 border-[#E9E6DC] text-[#2B2A4C]';
  let iconElement: React.ReactNode = null;

  switch (status) {
    case 'correct':
      // #3DAA6D
      bgStyle = 'bg-[#3DAA6D] text-white border-2 border-[#3DAA6D] shadow-sm';
      iconElement = <Check className="w-3.5 h-3.5 text-white/90 absolute bottom-1 right-1 stroke-[3]" />;
      break;
    case 'present':
      // #F2A93B
      bgStyle = 'bg-[#F2A93B] text-white border-2 border-[#F2A93B] shadow-sm';
      iconElement = <Circle className="w-2.5 h-2.5 fill-white text-white absolute bottom-1.5 right-1.5" />;
      break;
    case 'absent':
      // #D8D5CC
      bgStyle = 'bg-[#EFECE6] text-[#6E6C8A] border-2 border-[#D8D5CC]';
      break;
    case 'taping':
      bgStyle = 'bg-white border-2 border-[#7C5CFC] text-[#2B2A4C] scale-105 shadow-md';
      break;
    case 'empty':
    default:
      if (isCurrentRow && letter) {
        bgStyle = 'bg-white border-2 border-[#FFB627] text-[#2B2A4C] scale-[1.02] shadow-sm';
      } else {
        bgStyle = 'bg-[#FCFBF8] border-2 border-[#E9E6DC] text-[#2B2A4C]';
      }
      break;
  }

  const notchClass = isVaultNotch ? 'vault-notch rounded-tl-lg rounded-br-lg rounded-bl-lg' : 'rounded-xl';

  return (
    <div
      style={{
        animationDelay: `${animateFlipDelayMs}ms`,
      }}
      className={`relative w-11 h-11 xs:w-12 xs:h-12 sm:w-14 sm:h-14 flex items-center justify-center font-display text-xl xs:text-2xl sm:text-3xl font-bold uppercase transition-all duration-200 select-none ${notchClass} ${bgStyle} ${
        animateFlipDelayMs > 0 ? 'animate-flip' : ''
      }`}
    >
      <span className="leading-none">{letter}</span>
      {iconElement}
    </div>
  );
};
