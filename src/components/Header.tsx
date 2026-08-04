import React from 'react';
import { Lock, Flame, Trophy, Wallet, Volume2, VolumeX, ShieldCheck, Home, Calendar, Dumbbell, Swords, Award } from 'lucide-react';
import { PlayerProfile } from '../types';
import { sound } from '../utils/audio';

interface HeaderProps {
  profile: PlayerProfile;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenWallet: () => void;
  onOpenProofExplorer: () => void;
  isMuted: boolean;
  setIsMuted: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Header: React.FC<HeaderProps> = ({
  profile,
  activeTab,
  setActiveTab,
  onOpenWallet,
  onOpenProofExplorer,
  isMuted,
  setIsMuted,
}) => {
  const toggleMute = () => {
    const nextMute = !isMuted;
    sound.isMuted = nextMute;
    setIsMuted(nextMute);
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'daily', label: 'Daily Free', icon: Calendar },
    { id: 'practice', label: 'Practice', icon: Dumbbell },
    { id: 'duels', label: '1v1 Duels', icon: Swords },
    { id: 'leaderboard', label: 'Ranks', icon: Trophy },
    { id: 'profile', label: 'Profile', icon: Award },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FCFBF8]/95 backdrop-blur-md border-b border-[#E9E6DC] px-2.5 sm:px-4 py-2 sm:py-2.5 select-none">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-1.5 sm:gap-2">
        {/* Logo */}
        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-1.5 sm:gap-2 group cursor-pointer text-left shrink-0"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#FFB627] text-[#2B2A4C] rounded-xl flex items-center justify-center font-display font-bold shadow-xs vault-notch group-hover:scale-105 transition-transform">
            <Lock className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
          </div>
          <div>
            <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-[#2B2A4C] block leading-none">
              slotword
            </span>
            <span className="text-[9px] sm:text-[10px] font-sans font-medium text-[#6E6C8A] block -mt-0.5">
              locked to slot
            </span>
          </div>
        </button>

        {/* Center Pill Metrics (Desktop) */}
        <div className="hidden md:flex items-center gap-2 bg-white border border-[#E9E6DC] rounded-full px-3 py-1 shadow-2xs text-xs font-semibold">
          <div
            onClick={() => setActiveTab('profile')}
            className="flex items-center gap-1.5 text-[#2B2A4C] cursor-pointer hover:opacity-80 transition-opacity"
            title="Current Streak"
          >
            <Flame className="w-4 h-4 text-[#FFB627] fill-[#FFB627]" />
            <span>{profile.streakDays} days</span>
          </div>
          <span className="text-[#E9E6DC]">|</span>
          <div
            onClick={() => setActiveTab('leaderboard')}
            className="flex items-center gap-1.5 text-[#2B2A4C] cursor-pointer hover:opacity-80 transition-opacity"
            title="Daily Rank"
          >
            <Trophy className="w-3.5 h-3.5 text-[#7C5CFC]" />
            <span>Rank #48 today</span>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Mute toggle */}
          <button
            type="button"
            onClick={toggleMute}
            className="p-1.5 sm:p-2 text-[#6E6C8A] hover:text-[#2B2A4C] hover:bg-[#F4F1EA] rounded-xl transition-colors cursor-pointer min-w-[36px] min-h-[36px] flex items-center justify-center"
            title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Quick Verify proof button */}
          <button
            type="button"
            onClick={onOpenProofExplorer}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 bg-[#7C5CFC]/10 hover:bg-[#7C5CFC]/15 text-[#7C5CFC] font-mono text-xs font-semibold rounded-xl border border-[#7C5CFC]/20 transition-colors cursor-pointer min-h-[36px]"
            title="Inspect latest on-chain proof"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verify Proof</span>
          </button>

          {/* Wallet Connected Chip */}
          <button
            type="button"
            onClick={onOpenWallet}
            className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 bg-white hover:bg-[#F4F1EA] text-[#2B2A4C] font-mono text-xs font-semibold rounded-xl border border-[#E9E6DC] shadow-2xs transition-colors cursor-pointer min-h-[36px]"
          >
            <Wallet className="w-3.5 h-3.5 text-[#3DAA6D] shrink-0" />
            <span className="truncate max-w-[70px] xs:max-w-[100px] sm:max-w-[120px]">
              {profile.address.slice(0, 4)}..{profile.address.slice(-3)}
            </span>
            <span className="bg-[#3DAA6D]/15 text-[#3DAA6D] text-[10px] font-bold px-1.5 py-0.5 rounded-md">
              ${profile.usdcBalance.toFixed(1)}
            </span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Bar (Desktop Only, BottomDock handles mobile) */}
      <nav className="hidden md:flex max-w-5xl mx-auto items-center justify-center gap-2 mt-1.5 pt-1.5 border-t border-[#E9E6DC]/60 font-semibold px-0.5">
        {navItems.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer shrink-0 min-h-[36px] touch-manipulation ${
                isActive
                  ? 'bg-[#2B2A4C] text-white shadow-xs font-bold'
                  : 'text-[#6E6C8A] hover:text-[#2B2A4C] hover:bg-[#F4F1EA]'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#FFB627]' : 'text-[#6E6C8A]'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
};
