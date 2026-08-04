import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PlayerProfile, DuelRoom } from '../types';
import {
  Flame,
  Swords,
  Trophy,
  Play,
  Award,
  Sparkles,
  Zap,
  ArrowRight,
  Smile,
  Target,
  CheckCircle2,
} from 'lucide-react';
import { RivalsStrip } from '../components/RivalsStrip';
import { sound } from '../utils/audio';

interface HomeViewProps {
  profile: PlayerProfile;
  openRooms: DuelRoom[];
  dailySolved: boolean;
  dailyAttempts?: number;
  onStartDaily: () => void;
  onGoToDuels: () => void;
  onCreateDuel: () => void;
  onGoToBadges: () => void;
  onGoToLeaderboard: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  profile,
  openRooms,
  dailySolved,
  dailyAttempts,
  onStartDaily,
  onGoToDuels,
  onCreateDuel,
  onGoToBadges,
  onGoToLeaderboard,
}) => {
  // Interactive letter tiles for fun hero preview
  const [heroLetters, setHeroLetters] = useState([
    { char: 'S', status: 'correct' },
    { char: 'L', status: 'present' },
    { char: 'O', status: 'correct' },
    { char: 'T', status: 'correct' },
    { char: 'S', status: 'absent' },
  ]);

  const handleFlipHeroTile = (index: number) => {
    sound.playKeyClick();
    setHeroLetters((prev) =>
      prev.map((item, i) => {
        if (i === index) {
          const statuses = ['correct', 'present', 'absent'];
          const nextIndex = (statuses.indexOf(item.status) + 1) % statuses.length;
          return { ...item, status: statuses[nextIndex] };
        }
        return item;
      })
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-3 sm:py-6 px-3 sm:px-5 space-y-6 text-center sm:text-left selection:bg-[#FFB627]/30">
      {/* Playful Hero Card */}
      <motion.section
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="relative p-6 sm:p-8 bg-gradient-to-b from-[#FFFDF9] via-white to-[#F7F3E9] border-2 border-[#E9E6DC] rounded-3xl shadow-sm text-center space-y-5 overflow-hidden"
      >
        {/* Floating Background Accents */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-6 -left-6 w-32 h-32 bg-[#FFB627]/20 rounded-full blur-2xl pointer-events-none"
        />
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#7C5CFC]/20 rounded-full blur-2xl pointer-events-none"
        />

        {/* Fun Badge Tag */}
        <motion.div
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#2B2A4C] text-white rounded-full text-xs font-display font-extrabold shadow-xs tracking-wide"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#FFB627] animate-pulse" />
          <span>FUN DAILY WORD PUZZLES & 1v1 DUELS</span>
        </motion.div>

        {/* Big Catchy Title */}
        <div className="space-y-1.5 max-w-lg mx-auto">
          <h1 className="font-display font-black text-3xl sm:text-5xl text-[#2B2A4C] tracking-tight">
            Guess Words. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF9F1C] via-[#7C5CFC] to-[#2EC4B6]">
              Win Trophies & Duels!
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-[#6E6C8A] font-sans font-medium">
            Test your vocabulary in 6 tries or challenge friends in fast-paced 1v1 word battles!
          </p>
        </div>

        {/* Interactive Bouncy Tiles Preview */}
        <div className="flex flex-col items-center gap-1.5 py-1">
          <div className="flex justify-center gap-2 sm:gap-3">
            {heroLetters.map((tile, idx) => {
              const bgClass =
                tile.status === 'correct'
                  ? 'bg-[#3DAA6D] text-white border-[#3DAA6D] shadow-xs'
                  : tile.status === 'present'
                  ? 'bg-[#FFB627] text-[#2B2A4C] border-[#FFB627] shadow-xs'
                  : 'bg-[#6E6C8A] text-white border-[#6E6C8A]';

              return (
                <motion.button
                  key={idx}
                  type="button"
                  whileHover={{ scale: 1.15, rotate: idx % 2 === 0 ? 4 : -4 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleFlipHeroTile(idx)}
                  className={`w-11 h-11 sm:w-13 sm:h-13 rounded-2xl border-2 flex items-center justify-center font-display font-black text-xl sm:text-2xl cursor-pointer transition-all ${bgClass}`}
                >
                  {tile.char}
                </motion.button>
              );
            })}
          </div>
          <span className="text-[11px] font-sans font-semibold text-[#8E8C9A]">
            ✨ Tap the letter tiles above to test colors!
          </span>
        </div>

        {/* Quick Launch Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1 max-w-md mx-auto">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ y: 2 }}
            onClick={onStartDaily}
            className="w-full sm:w-auto flex-1 py-3.5 px-6 bg-[#2B2A4C] hover:bg-[#1d1c33] text-white font-display font-extrabold text-sm rounded-2xl flex items-center justify-center gap-2 shadow-tactile-primary cursor-pointer transition-all min-h-[48px]"
          >
            <Play className="w-4 h-4 fill-white" />
            {dailySolved ? `Today Solved! (${dailyAttempts} Tries)` : "Play Free Daily Puzzle"}
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ y: 2 }}
            onClick={onGoToDuels}
            className="w-full sm:w-auto flex-1 py-3.5 px-6 bg-[#FFB627] hover:bg-[#efa619] text-[#2B2A4C] font-display font-extrabold text-sm rounded-2xl flex items-center justify-center gap-2 shadow-tactile-amber cursor-pointer transition-all min-h-[48px]"
          >
            <Swords className="w-4 h-4 stroke-[2.5]" />
            Join 1v1 Duels
          </motion.button>
        </div>
      </motion.section>

      {/* Simplified Play Mode Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Daily Mode Card */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
          className="p-5 bg-white border-2 border-[#E9E6DC] rounded-3xl shadow-2xs space-y-3 flex flex-col justify-between text-left"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-display font-bold text-[#FFB627] bg-[#FFB627]/15 px-3 py-1 rounded-full uppercase flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 fill-[#FFB627]" /> Daily Challenge
            </span>
            <span className="text-xs font-sans font-extrabold text-[#3DAA6D]">
              {dailySolved ? '✓ Done Today' : 'Ready!'}
            </span>
          </div>

          <div className="space-y-1">
            <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#2B2A4C]">
              Today's Secret Word
            </h3>
            <p className="text-xs text-[#6E6C8A] font-sans">
              One puzzle every day. Guess the 5 letters in 6 turns!
            </p>
          </div>

          <button
            type="button"
            onClick={onStartDaily}
            className="w-full py-3 px-4 bg-[#2B2A4C] hover:bg-[#1d1c33] text-white font-display font-extrabold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-colors min-h-[44px]"
          >
            <Play className="w-4 h-4 fill-white" />
            {dailySolved ? 'View Today\'s Result' : 'Start Daily Game'}
          </button>
        </motion.div>

        {/* 1v1 Duels Card */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
          className="p-5 bg-white border-2 border-[#E9E6DC] rounded-3xl shadow-2xs space-y-3 flex flex-col justify-between text-left"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-display font-bold text-[#7C5CFC] bg-[#7C5CFC]/15 px-3 py-1 rounded-full uppercase flex items-center gap-1.5">
              <Swords className="w-3.5 h-3.5" /> Live Duels
            </span>
            <span className="text-xs font-mono font-bold text-[#3DAA6D]">
              {openRooms.length} Rooms Waiting
            </span>
          </div>

          <div className="space-y-1">
            <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#2B2A4C]">
              Race a Rival
            </h3>
            <p className="text-xs text-[#6E6C8A] font-sans">
              Solve the word faster than your opponent to win the match!
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onGoToDuels}
              className="py-2.5 px-3 bg-[#FCFBF8] hover:bg-[#F4F1EA] text-[#2B2A4C] font-display font-bold text-xs rounded-xl border border-[#E9E6DC] cursor-pointer text-center min-h-[42px]"
            >
              Find Room
            </button>
            <button
              type="button"
              onClick={onCreateDuel}
              className="py-2.5 px-3 bg-[#7C5CFC] hover:bg-[#6849e3] text-white font-display font-bold text-xs rounded-xl cursor-pointer shadow-xs text-center min-h-[42px]"
            >
              + Create Duel
            </button>
          </div>
        </motion.div>
      </div>

      {/* Rivals Strip */}
      <RivalsStrip onChallengeRival={onCreateDuel} />

      {/* Easy 3-Step How To Play */}
      <section className="p-5 sm:p-7 bg-white border-2 border-[#E9E6DC] rounded-3xl shadow-2xs space-y-5 text-center">
        <div className="space-y-1">
          <span className="text-xs font-display font-bold text-[#7C5CFC] uppercase tracking-wider">
            QUICK RULES
          </span>
          <h2 className="font-display font-black text-xl sm:text-2xl text-[#2B2A4C]">
            How To Play In 30 Seconds
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-left">
          <div className="p-4 bg-[#FCFBF8] border border-[#E9E6DC] rounded-2xl flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FFB627]/20 text-[#2B2A4C] flex items-center justify-center font-display font-black text-base shrink-0">
              1
            </div>
            <div>
              <h4 className="font-display font-bold text-sm text-[#2B2A4C] flex items-center gap-1">
                Type 5 Letters
              </h4>
              <p className="text-xs text-[#6E6C8A] font-sans mt-0.5">
                Guess any valid 5-letter word to start unlocking clues.
              </p>
            </div>
          </div>

          <div className="p-4 bg-[#FCFBF8] border border-[#E9E6DC] rounded-2xl flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#3DAA6D]/20 text-[#3DAA6D] flex items-center justify-center font-display font-black text-base shrink-0">
              2
            </div>
            <div>
              <h4 className="font-display font-bold text-sm text-[#2B2A4C] flex items-center gap-1">
                Watch Colors Flip
              </h4>
              <p className="text-xs text-[#6E6C8A] font-sans mt-0.5">
                Green = perfect spot! Yellow = wrong spot. Gray = not in word.
              </p>
            </div>
          </div>

          <div className="p-4 bg-[#FCFBF8] border border-[#E9E6DC] rounded-2xl flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#7C5CFC]/20 text-[#7C5CFC] flex items-center justify-center font-display font-black text-base shrink-0">
              3
            </div>
            <div>
              <h4 className="font-display font-bold text-sm text-[#2B2A4C] flex items-center gap-1">
                Win & Streak!
              </h4>
              <p className="text-xs text-[#6E6C8A] font-sans mt-0.5">
                Solve in 6 tries or fewer to level up your streak and earn badges!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats & Badges Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Streak Stats */}
        <div className="p-5 bg-white border-2 border-[#E9E6DC] rounded-3xl shadow-2xs space-y-3 text-left">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#2B2A4C]">
              <Flame className="w-4 h-4 text-[#FFB627] fill-[#FFB627]" />
              <span>Your Daily Progress</span>
            </div>
            <span className="text-xs font-mono text-[#6E6C8A]">Best: {profile.longestStreak} Days</span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center py-1">
            <div className="p-3 bg-[#FCFBF8] border border-[#E9E6DC] rounded-2xl">
              <span className="font-display font-extrabold text-xl text-[#2B2A4C] block leading-none">
                🔥 {profile.streakDays}
              </span>
              <span className="text-[10px] font-sans text-[#6E6C8A] uppercase font-bold">Streak</span>
            </div>
            <div className="p-3 bg-[#FCFBF8] border border-[#E9E6DC] rounded-2xl">
              <span className="font-display font-extrabold text-xl text-[#2B2A4C] block leading-none">
                {profile.totalDailySolved}
              </span>
              <span className="text-[10px] font-sans text-[#6E6C8A] uppercase font-bold">Solved</span>
            </div>
            <div className="p-3 bg-[#FCFBF8] border border-[#E9E6DC] rounded-2xl">
              <span className="font-display font-extrabold text-xl text-[#3DAA6D] block leading-none">
                {profile.totalDuelsWon}/{profile.totalDuelsPlayed}
              </span>
              <span className="text-[10px] font-sans text-[#6E6C8A] uppercase font-bold">Duels Won</span>
            </div>
          </div>
        </div>

        {/* Badges Preview */}
        <div className="p-5 bg-white border-2 border-[#E9E6DC] rounded-3xl shadow-2xs space-y-3 flex flex-col justify-between text-left">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#2B2A4C]">
              <Award className="w-4 h-4 text-[#7C5CFC]" />
              <span>Badges</span>
            </div>
            <button
              type="button"
              onClick={onGoToBadges}
              className="text-xs font-sans text-[#7C5CFC] hover:underline flex items-center gap-0.5 cursor-pointer font-bold"
            >
              See All ({profile.badges.filter((b) => b.earned).length}) <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto py-1 no-scrollbar">
            {profile.badges
              .filter((b) => b.earned)
              .slice(0, 3)
              .map((badge) => (
                <div
                  key={badge.id}
                  className="p-2.5 bg-[#FCFBF8] border border-[#E9E6DC] rounded-2xl shrink-0 flex items-center gap-2"
                  title={badge.description}
                >
                  <div className="w-8 h-8 rounded-xl bg-[#FFB627]/20 text-[#2B2A4C] flex items-center justify-center font-bold text-sm">
                    🏅
                  </div>
                  <div>
                    <span className="font-display font-bold text-xs text-[#2B2A4C] block leading-none">
                      {badge.title}
                    </span>
                    <span className="text-[10px] font-sans text-[#6E6C8A]">
                      {badge.category.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};


