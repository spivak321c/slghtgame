import React, { useState } from 'react';
import { GameMode, TileStatus } from '../types';
import { ArrowLeft, RefreshCw, Flame, Lock, ShieldCheck, Share2, Check, Sparkles, Trophy, ExternalLink } from 'lucide-react';
import { Tile } from '../components/Tile';
import { Keyboard } from '../components/Keyboard';
import { AttemptKeys } from '../components/AttemptKeys';
import { isValidWord, getRandomPracticeWord } from '../data/words';
import { sound } from '../utils/audio';
import confetti from 'canvas-confetti';

interface PuzzleViewProps {
  mode: GameMode;
  dayIndex: number;
  solutionWord: string;
  streakDays: number;
  onBack: () => void;
  onSolveComplete: (attempts: number, word: string) => void;
}

export const PuzzleView: React.FC<PuzzleViewProps> = ({
  mode,
  dayIndex,
  solutionWord,
  streakDays,
  onBack,
  onSolveComplete,
}) => {
  const [currentTarget, setCurrentTarget] = useState(solutionWord.toUpperCase());
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [isInvalidShake, setIsInvalidShake] = useState(false);
  const [isSolved, setIsSolved] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const triggerVictoryConfetti = () => {
    // Center main blast
    confetti({
      particleCount: 80,
      spread: 80,
      origin: { y: 0.55 },
      colors: ['#3DAA6D', '#FFB627', '#7C5CFC', '#3B82F6', '#FF5A5F'],
    });

    // Delayed cannon blasts from left and right corners
    setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.65 },
        colors: ['#3DAA6D', '#FFB627', '#7C5CFC'],
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.65 },
        colors: ['#3DAA6D', '#FFB627', '#7C5CFC'],
      });
    }, 250);
  };

  const handleChar = (char: string) => {
    if (isSolved || isGameOver || currentGuess.length >= 5) return;
    setCurrentGuess((prev) => prev + char);
  };

  const handleDelete = () => {
    if (isSolved || isGameOver || currentGuess.length === 0) return;
    setCurrentGuess((prev) => prev.slice(0, -1));
  };

  const handleEnter = () => {
    if (isSolved || isGameOver) return;
    if (currentGuess.length !== 5) {
      sound.playError();
      setIsInvalidShake(true);
      setTimeout(() => setIsInvalidShake(false), 500);
      return;
    }

    if (!isValidWord(currentGuess)) {
      sound.playError();
      setIsInvalidShake(true);
      setTimeout(() => setIsInvalidShake(false), 500);
      return;
    }

    const newGuesses = [...guesses, currentGuess.toUpperCase()];
    setGuesses(newGuesses);
    setCurrentGuess('');

    if (currentGuess.toUpperCase() === currentTarget) {
      sound.playSuccess();
      setIsSolved(true);
      triggerVictoryConfetti();
      onSolveComplete(newGuesses.length, currentTarget);
    } else if (newGuesses.length >= 6) {
      sound.playError();
      setIsGameOver(true);
    } else {
      sound.playKeyLock();
    }
  };

  const handleNextPractice = () => {
    sound.playKeyClick();
    const nextWord = getRandomPracticeWord();
    setCurrentTarget(nextWord.toUpperCase());
    setGuesses([]);
    setCurrentGuess('');
    setIsSolved(false);
    setIsGameOver(false);
    setCopiedShare(false);
  };

  const handleCopyShareResult = () => {
    let resultText = `slotword ${mode === 'daily' ? `Day #${dayIndex}` : 'Practice'} ${guesses.length}/6 🔒\n\n`;

    guesses.forEach((guess) => {
      let rowEmoji = '';
      for (let i = 0; i < 5; i++) {
        if (guess[i] === currentTarget[i]) {
          rowEmoji += '🟩';
        } else if (currentTarget.includes(guess[i])) {
          rowEmoji += '🟨';
        } else {
          rowEmoji += '⬛';
        }
      }
      resultText += rowEmoji + '\n';
    });

    resultText += '\nPlay at https://ai.studio/build';

    navigator.clipboard.writeText(resultText);
    setCopiedShare(true);
    sound.playKeyClick();
    setTimeout(() => setCopiedShare(false), 2500);
  };

  // Calculate per-letter status for keyboard
  const keyStatuses: Record<string, TileStatus> = {};
  guesses.forEach((guess) => {
    for (let i = 0; i < 5; i++) {
      const char = guess[i];
      if (currentTarget[i] === char) {
        keyStatuses[char] = 'correct';
      } else if (currentTarget.includes(char) && keyStatuses[char] !== 'correct') {
        keyStatuses[char] = 'present';
      } else if (!currentTarget.includes(char)) {
        keyStatuses[char] = 'absent';
      }
    }
  });

  return (
    <div className="w-full max-w-lg mx-auto py-2 sm:py-3 px-2 sm:px-3 space-y-3 sm:space-y-4 text-left relative">
      {/* Top Bar */}
      <div className="flex items-center justify-between p-2.5 sm:p-3 bg-white border border-[#E9E6DC] rounded-2xl shadow-2xs">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-display font-bold text-[#6E6C8A] hover:text-[#2B2A4C] cursor-pointer min-h-[36px]"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="text-center">
          <h2 className="font-display font-bold text-sm sm:text-base text-[#2B2A4C] leading-none">
            {mode === 'daily' ? `Day #${dayIndex}` : 'Practice Round'}
          </h2>
          <span className="text-[9px] sm:text-[10px] font-mono text-[#6E6C8A]">
            {mode === 'daily' ? 'ON-CHAIN SOLANA' : 'UNLIMITED PRACTICE'}
          </span>
        </div>

        <div className="flex items-center gap-1 text-xs font-bold text-[#2B2A4C] bg-[#FCFBF8] border border-[#E9E6DC] px-2.5 py-1 rounded-xl">
          <Flame className="w-3.5 h-3.5 text-[#FFB627] fill-[#FFB627]" />
          <span>{streakDays}</span>
        </div>
      </div>

      {/* Grid Canvas */}
      <div className="flex flex-col items-center gap-1 sm:gap-1.5 my-1 sm:my-2">
        {Array.from({ length: 6 }).map((_, rowIndex) => {
          const isCurrent = rowIndex === guesses.length;
          const guessStr = isCurrent ? currentGuess : guesses[rowIndex] || '';

          return (
            <div
              key={rowIndex}
              className={`flex gap-1 sm:gap-1.5 ${isCurrent && isInvalidShake ? 'animate-shake' : ''}`}
            >
              {Array.from({ length: 5 }).map((_, colIndex) => {
                const letter = guessStr[colIndex] || '';
                let status: TileStatus = 'empty';

                if (rowIndex < guesses.length) {
                  const targetChar = currentTarget[colIndex];
                  if (letter === targetChar) status = 'correct';
                  else if (currentTarget.includes(letter)) status = 'present';
                  else status = 'absent';
                }

                return (
                  <Tile
                    key={colIndex}
                    letter={letter}
                    status={status}
                    isCurrentRow={isCurrent}
                    isVaultNotch
                  />
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Attempt Keys Indicator */}
      <AttemptKeys usedAttempts={guesses.length} />

      {/* Game Over Banner */}
      {isGameOver && (
        <div className="p-4 bg-[#E8604F]/10 border border-[#E8604F]/30 rounded-2xl text-center space-y-2 animate-pop-scale">
          <span className="font-display font-bold text-base text-[#E8604F] block">
            Out of keys! The secret word was <span className="underline decoration-2">{currentTarget}</span>.
          </span>
          {mode === 'practice' && (
            <button
              type="button"
              onClick={handleNextPractice}
              className="py-2.5 px-4 bg-[#2B2A4C] text-white font-display font-bold text-xs rounded-xl cursor-pointer shadow-xs inline-flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Practice Another Word
            </button>
          )}
        </div>
      )}

      {/* Scale-Up Celebratory Win Card / Modal Overlay */}
      {isSolved && (
        <div className="p-5 sm:p-6 bg-gradient-to-b from-white to-[#FCFBF8] border-2 border-[#3DAA6D]/40 rounded-3xl text-center space-y-4 shadow-xl animate-pop-scale relative overflow-hidden">
          {/* Top Decorative Sparkles */}
          <div className="absolute top-2 right-3 text-[#FFB627] opacity-80">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>

          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#3DAA6D]/15 text-[#3DAA6D] vault-notch shadow-xs mx-auto">
            <Trophy className="w-7 h-7" />
          </div>

          <div>
            <span className="text-xs font-mono font-bold text-[#3DAA6D] uppercase tracking-wider block">
              VAULT UNLOCKED
            </span>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#2B2A4C]">
              {mode === 'daily' ? `Day #${dayIndex} Solved!` : 'Practice Solved!'}
            </h3>
            <p className="text-xs text-[#6E6C8A] font-sans mt-1">
              Guessed correctly in <strong className="text-[#2B2A4C]">{guesses.length}</strong> {guesses.length === 1 ? 'attempt' : 'attempts'}
            </p>
          </div>

          {/* Solution Word Tiles */}
          <div className="flex justify-center gap-1.5 py-1">
            {currentTarget.split('').map((char, i) => (
              <div
                key={i}
                className="w-9 h-9 sm:w-11 sm:h-11 bg-[#3DAA6D] text-white font-display font-bold text-lg sm:text-xl flex items-center justify-center rounded-xl vault-notch shadow-xs"
              >
                {char}
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            <button
              type="button"
              onClick={handleCopyShareResult}
              className="flex-1 py-3 px-4 bg-[#FFB627] hover:bg-[#efa619] text-[#2B2A4C] font-display font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-transform active:scale-95 min-h-[44px]"
            >
              {copiedShare ? (
                <>
                  <Check className="w-4 h-4 text-[#2B2A4C]" /> Copied Grid to Clipboard!
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" /> Share Result
                </>
              )}
            </button>

            {mode === 'practice' ? (
              <button
                type="button"
                onClick={handleNextPractice}
                className="flex-1 py-3 px-4 bg-[#2B2A4C] hover:bg-[#1e1d37] text-white font-display font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-transform active:scale-95 min-h-[44px]"
              >
                <RefreshCw className="w-4 h-4" /> Practice Next Word
              </button>
            ) : (
              <button
                type="button"
                onClick={() => triggerVictoryConfetti()}
                className="py-3 px-4 bg-[#7C5CFC]/10 hover:bg-[#7C5CFC]/20 text-[#7C5CFC] font-display font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-1.5 cursor-pointer min-h-[44px]"
              >
                <Sparkles className="w-4 h-4" /> Re-trigger Confetti
              </button>
            )}
          </div>
        </div>
      )}

      {/* Keyboard Controls */}
      {!isSolved && !isGameOver && (
        <Keyboard
          keyStatuses={keyStatuses}
          onChar={handleChar}
          onDelete={handleDelete}
          onEnter={handleEnter}
        />
      )}
    </div>
  );
};
