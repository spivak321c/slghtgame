import React from 'react';
import { RIVALS } from '../data/initialData';
import { Users, Swords } from 'lucide-react';

interface RivalsStripProps {
  onChallengeRival: (username: string) => void;
}

export const RivalsStrip: React.FC<RivalsStripProps> = ({ onChallengeRival }) => {
  return (
    <div className="p-4 bg-white border-2 border-[#E9E6DC] rounded-3xl text-left shadow-2xs">
      <div className="flex items-center justify-between mb-2.5 px-1">
        <span className="text-xs font-display font-extrabold text-[#2B2A4C] uppercase tracking-wide flex items-center gap-1.5">
          <Users className="w-4 h-4 text-[#7C5CFC]" /> Active Word Rivals
        </span>
        <span className="text-[11px] font-sans font-bold text-[#6E6C8A]">3 Active Matches</span>
      </div>

      <div className="flex items-center gap-2.5 overflow-x-auto pb-1 no-scrollbar">
        {RIVALS.map((rival) => (
          <div
            key={rival.username}
            className="flex items-center gap-2.5 p-2.5 bg-[#FCFBF8] border border-[#E9E6DC] rounded-2xl shrink-0 shadow-2xs"
          >
            <span className="text-xl bg-white p-1 rounded-xl border border-[#E9E6DC]">{rival.avatar}</span>
            <div>
              <span className="font-display font-extrabold text-xs text-[#2B2A4C] block leading-none">
                @{rival.username}
              </span>
              <span className="text-[10px] font-mono font-bold text-[#3DAA6D]">
                Record: {rival.wins}W - {rival.losses}L
              </span>
            </div>
            <button
              type="button"
              onClick={() => onChallengeRival(rival.username)}
              className="ml-1 p-2 bg-[#7C5CFC] hover:bg-[#6849e3] text-white rounded-xl cursor-pointer transition-transform active:scale-95 shadow-xs flex items-center gap-1 text-[11px] font-display font-bold"
              title={`Challenge @${rival.username}`}
            >
              <Swords className="w-3.5 h-3.5" />
              <span>Duel</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
