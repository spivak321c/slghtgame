import React, { useState } from 'react';
import { DuelRoom } from '../types';
import { Swords, Plus, ShieldCheck, Clock, Users, ArrowRight } from 'lucide-react';
import { RivalsStrip } from '../components/RivalsStrip';

interface DuelsViewProps {
  rooms: DuelRoom[];
  userAddress: string;
  onOpenCreateModal: () => void;
  onJoinRoom: (room: DuelRoom) => void;
}

export const DuelsView: React.FC<DuelsViewProps> = ({
  rooms,
  userAddress,
  onOpenCreateModal,
  onJoinRoom,
}) => {
  const [stakeFilter, setStakeFilter] = useState<number | 'all'>('all');

  const filteredRooms = rooms.filter((room) => {
    if (stakeFilter === 'all') return true;
    return room.stakeAmount === stakeFilter;
  });

  return (
    <div className="w-full max-w-4xl mx-auto py-4 px-4 space-y-5 text-left">
      {/* Top Banner */}
      <div className="p-5 bg-white border border-[#E9E6DC] rounded-2xl shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-bold text-[#7C5CFC] bg-[#7C5CFC]/15 px-2.5 py-0.5 rounded-full uppercase">
              1v1 Skill Duels
            </span>
            <span className="text-xs font-mono text-[#3DAA6D]">Solana Non-Custodial Escrow</span>
          </div>
          <h2 className="font-display font-extrabold text-2xl text-[#2B2A4C]">
            Staked Duel Arena
          </h2>
          <p className="text-xs text-[#6E6C8A] font-sans mt-0.5">
            Every duel uses its own unique word — solving today's free puzzle gives no advantage here.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCreateModal}
          className="py-3 px-5 bg-[#7C5CFC] hover:bg-[#6849e3] text-white font-display font-bold text-sm rounded-xl cursor-pointer shadow-xs flex items-center justify-center gap-2 shrink-0 transition-transform active:scale-[0.98]"
        >
          <Plus className="w-4 h-4 stroke-[3]" /> Create a duel
        </button>
      </div>

      {/* Rivals Strip */}
      <RivalsStrip onChallengeRival={onOpenCreateModal} />

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 text-xs font-semibold w-full">
          <span className="text-[#6E6C8A] font-bold mr-1 shrink-0 whitespace-nowrap">Filter Stakes:</span>
          {(['all', 1, 2, 5, 10] as const).map((filterVal) => (
            <button
              key={filterVal.toString()}
              type="button"
              onClick={() => setStakeFilter(filterVal)}
              className={`px-3 py-1.5 rounded-xl border transition-all cursor-pointer shrink-0 min-h-[36px] touch-manipulation ${
                stakeFilter === filterVal
                  ? 'bg-[#2B2A4C] text-white border-[#2B2A4C] shadow-2xs font-bold'
                  : 'bg-white text-[#2B2A4C] border-[#E9E6DC] hover:bg-[#F4F1EA]'
              }`}
            >
              {filterVal === 'all' ? 'All Rooms' : `$${filterVal}.00`}
            </button>
          ))}
        </div>
      </div>

      {/* Open Rooms List */}
      <div className="space-y-2.5">
        {filteredRooms.length === 0 ? (
          <div className="p-8 bg-white border border-[#E9E6DC] rounded-2xl text-center space-y-3">
            <Swords className="w-8 h-8 text-[#6E6C8A] mx-auto opacity-40" />
            <p className="text-sm font-sans text-[#6E6C8A]">
              No open duel rooms match this stake filter. Create one to challenge players!
            </p>
            <button
              type="button"
              onClick={onOpenCreateModal}
              className="py-2.5 px-4 bg-[#2B2A4C] text-white font-display font-bold text-xs rounded-xl cursor-pointer"
            >
              + Create $2.00 Room
            </button>
          </div>
        ) : (
          filteredRooms.map((room) => {
            const isMyRoom = room.creator.address === userAddress;
            return (
              <div
                key={room.id}
                className="p-4 bg-white border border-[#E9E6DC] rounded-2xl shadow-2xs flex items-center justify-between gap-3 hover:border-[#7C5CFC]/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#7C5CFC]/15 text-[#7C5CFC] flex items-center justify-center font-bold">
                    <Swords className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-sm text-[#2B2A4C]">
                        @{room.creator.username}
                      </span>
                      {isMyRoom && (
                        <span className="bg-[#FFB627]/20 text-[#2B2A4C] text-[10px] font-bold px-1.5 py-0.5 rounded">
                          YOU
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-mono font-bold text-[#3DAA6D] block">
                      Staked: ${room.stakeAmount.toFixed(2)} USDC
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline-block text-xs font-sans text-[#6E6C8A]">
                    {room.createdAt}
                  </span>
                  <button
                    type="button"
                    onClick={() => onJoinRoom(room)}
                    className="py-2.5 px-4 bg-[#2B2A4C] hover:bg-[#1f1e38] text-white font-display font-bold text-xs rounded-xl cursor-pointer flex items-center gap-1.5 shadow-xs transition-transform active:scale-95"
                  >
                    {isMyRoom ? 'Enter Arena' : 'Join Duel'} <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
