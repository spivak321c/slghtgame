import React from 'react';
import { PlayerProfile } from '../types';
import { Wallet, Award, Flame, ShieldAlert, CheckCircle2, Lock, PlusCircle } from 'lucide-react';
import { PlayMindfullyCard } from '../components/PlayMindfullyCard';

interface ProfileViewProps {
  profile: PlayerProfile;
  onOpenWallet: () => void;
  onUpdateWeeklyLimit: (limit: number) => void;
  onSetCoolOff: (hours: number) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  onOpenWallet,
  onUpdateWeeklyLimit,
  onSetCoolOff,
}) => {
  const earnedBadges = profile.badges.filter((b) => b.earned);
  const lockedBadges = profile.badges.filter((b) => !b.earned);

  return (
    <div className="w-full max-w-4xl mx-auto py-4 px-4 space-y-5 text-left">
      {/* Wallet Banner Card */}
      <div className="p-5 bg-white border border-[#E9E6DC] rounded-2xl shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#3DAA6D]/15 text-[#3DAA6D] flex items-center justify-center font-bold">
            <Wallet className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display font-bold text-lg text-[#2B2A4C]">
                @{profile.username}
              </h2>
              <span className="px-2 py-0.5 bg-[#3DAA6D]/15 text-[#3DAA6D] text-[10px] font-mono font-bold rounded-md">
                CONNECTED
              </span>
            </div>
            <p className="text-xs font-mono text-[#6E6C8A]">
              {profile.address}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-right px-3 py-1 bg-[#FCFBF8] border border-[#E9E6DC] rounded-xl font-mono">
            <span className="text-[10px] text-[#6E6C8A] font-sans font-bold block">BALANCE</span>
            <span className="font-bold text-sm text-[#3DAA6D]">${profile.usdcBalance.toFixed(2)} USDC</span>
          </div>
          <button
            type="button"
            onClick={onOpenWallet}
            className="py-2.5 px-4 bg-[#2B2A4C] hover:bg-[#1f1e38] text-white font-display font-bold text-xs rounded-xl cursor-pointer shadow-xs"
          >
            Manage Wallet
          </button>
        </div>
      </div>

      {/* Streak Heatmap Strip */}
      <div className="p-4 bg-white border border-[#E9E6DC] rounded-2xl shadow-xs space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-[#2B2A4C]">
          <span className="flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-[#FFB627] fill-[#FFB627]" /> 12-Day Active Streak Calendar
          </span>
          <span className="text-[#6E6C8A] font-mono font-normal">Longest: {profile.longestStreak} days</span>
        </div>
        <div className="flex gap-1.5 overflow-x-auto py-1">
          {Array.from({ length: 14 }).map((_, i) => {
            const isActive = i < 12;
            return (
              <div
                key={i}
                className={`w-7 h-8 rounded-lg flex items-center justify-center font-display text-xs font-bold shrink-0 ${
                  isActive
                    ? 'bg-[#FFB627]/20 border border-[#FFB627] text-[#2B2A4C]'
                    : 'bg-[#FCFBF8] border border-[#E9E6DC] text-[#6E6C8A] opacity-40'
                }`}
              >
                {isActive ? '🔥' : '·'}
              </div>
            );
          })}
        </div>
      </div>

      {/* Badge Case */}
      <div className="p-5 bg-white border border-[#E9E6DC] rounded-2xl shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#7C5CFC]" />
            <h3 className="font-display font-bold text-base text-[#2B2A4C]">
              Badge Case ({earnedBadges.length} of {profile.badges.length} unlocked)
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {/* Earned Badges */}
          {earnedBadges.map((badge) => (
            <div
              key={badge.id}
              className="p-3 bg-[#FCFBF8] border border-[#FFB627]/40 rounded-xl space-y-1.5 text-left relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-xs text-[#2B2A4C] flex items-center gap-1">
                  🏅 {badge.title}
                </span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#3DAA6D]" />
              </div>
              <p className="text-[11px] font-sans text-[#6E6C8A] leading-snug">
                {badge.description}
              </p>
              <span className="text-[9px] font-mono text-[#3DAA6D] block font-bold">
                UNLOCKED {badge.earnedAt}
              </span>
            </div>
          ))}

          {/* Locked Badges with Explicit Criteria */}
          {lockedBadges.map((badge) => (
            <div
              key={badge.id}
              className="p-3 bg-[#FCFBF8] border border-[#E9E6DC] border-dashed rounded-xl space-y-1.5 text-left opacity-75"
            >
              <div className="flex items-center justify-between text-[#6E6C8A]">
                <span className="font-display font-bold text-xs flex items-center gap-1">
                  <Lock className="w-3 h-3 text-[#6E6C8A]" /> {badge.title}
                </span>
                <span className="text-[9px] font-mono font-bold bg-[#E9E6DC] px-1.5 py-0.5 rounded">
                  LOCKED
                </span>
              </div>
              <p className="text-[11px] font-sans text-[#6E6C8A] leading-snug">
                {badge.lockedCriteria}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Play Mindfully Responsible Gaming Card */}
      <PlayMindfullyCard
        profile={profile}
        onUpdateLimit={onUpdateWeeklyLimit}
        onSetCoolOff={onSetCoolOff}
      />
    </div>
  );
};
