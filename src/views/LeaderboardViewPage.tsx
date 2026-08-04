import React from 'react';
import { LeaderboardEntry } from '../types';
import { Trophy, ShieldCheck, Search, Clock, Award } from 'lucide-react';

interface LeaderboardViewPageProps {
  entries: LeaderboardEntry[];
  onInspectProof: (entry: LeaderboardEntry) => void;
}

export const LeaderboardViewPage: React.FC<LeaderboardViewPageProps> = ({
  entries,
  onInspectProof,
}) => {
  return (
    <div className="w-full max-w-3xl mx-auto py-4 px-4 space-y-4 text-left">
      {/* Top Banner */}
      <div className="p-5 bg-white border border-[#E9E6DC] rounded-2xl shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-bold text-[#FFB627] bg-[#FFB627]/15 px-2.5 py-0.5 rounded-full uppercase">
              Day #214
            </span>
            <span className="text-xs font-mono text-[#3DAA6D]">Fewest Attempts Ranking</span>
          </div>
          <h2 className="font-display font-extrabold text-2xl text-[#2B2A4C]">
            Daily Leaderboard
          </h2>
          <p className="text-xs text-[#6E6C8A] font-sans mt-0.5">
            Every entry is locked with an on-chain cryptographic proof commitment.
          </p>
        </div>

        <div className="p-3 bg-[#FCFBF8] border border-[#E9E6DC] rounded-xl text-center shrink-0">
          <span className="text-[10px] font-sans font-bold text-[#6E6C8A] uppercase block">
            Your Rank
          </span>
          <span className="font-display font-extrabold text-xl text-[#7C5CFC]">
            #48 Today
          </span>
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="bg-white border border-[#E9E6DC] rounded-2xl overflow-hidden shadow-xs">
        <div className="divide-y divide-[#E9E6DC]">
          {entries.map((entry) => {
            const isTop3 = entry.rank <= 3;
            const medal =
              entry.rank === 1 ? '🥇' : entry.rank === 2 ? '🥈' : entry.rank === 3 ? '🥉' : `#${entry.rank}`;

            return (
              <div
                key={entry.address + entry.rank}
                className={`p-3.5 flex items-center justify-between gap-2 transition-colors ${
                  entry.isCurrentUser ? 'bg-[#FFB627]/10 border-l-4 border-[#FFB627]' : 'hover:bg-[#FCFBF8]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-display font-bold text-base w-8 text-center text-[#2B2A4C]">
                    {medal}
                  </span>
                  <div>
                    <span className="font-display font-bold text-sm text-[#2B2A4C] block leading-none">
                      {entry.username}
                    </span>
                    <span className="text-[10px] font-mono text-[#6E6C8A]">
                      {entry.address}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="font-mono font-bold text-xs text-[#2B2A4C] block">
                      {entry.attempts} {entry.attempts === 1 ? 'try' : 'tries'}
                    </span>
                    <span className="text-[10px] font-sans text-[#6E6C8A]">
                      {entry.timeSeconds}s
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onInspectProof(entry)}
                    className="py-1.5 px-2.5 bg-[#7C5CFC]/10 hover:bg-[#7C5CFC]/20 text-[#7C5CFC] font-mono font-semibold text-xs rounded-xl border border-[#7C5CFC]/20 flex items-center gap-1 cursor-pointer transition-colors"
                    title="Verify cryptographic proof commitment"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verify</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
