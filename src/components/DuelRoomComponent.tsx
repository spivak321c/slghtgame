import React, { useState, useEffect, useCallback } from 'react';
import { DuelRoom, CommitRevealStep } from '../types';
import { Lock, Unlock, ShieldCheck, Clock, RefreshCw, Trophy, ArrowLeft, Check, AlertCircle } from 'lucide-react';
import { Tile } from './Tile';
import { Keyboard } from './Keyboard';
import { AttemptKeys } from './AttemptKeys';
import { isValidWord } from '../data/words';
import { sound } from '../utils/audio';
import { generateTxHash, sha256Hex } from '../utils/crypto';

interface DuelRoomComponentProps {
  room: DuelRoom;
  userAddress: string;
  onBack: () => void;
  onSettle: (roomId: string, winnerAddress: string, payout: number) => void;
  onEarnBadge: (badgeId: string) => void;
}

export const DuelRoomComponent: React.FC<DuelRoomComponentProps> = ({
  room,
  userAddress,
  onBack,
  onSettle,
  onEarnBadge,
}) => {
  const targetWord = (room.solutionWord || 'VAULT').toUpperCase();
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [isInvalidShake, setIsInvalidShake] = useState(false);
  const [isSolved, setIsSolved] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);

  // Commit-Reveal State Machine
  const [step, setStep] = useState<CommitRevealStep>('idle');
  const [commitTx, setCommitTx] = useState<string | null>(null);
  const [revealTx, setRevealTx] = useState<string | null>(null);

  // Opponent Simulated State
  const [oppCommitted, setOppCommitted] = useState(false);
  const [oppRevealed, setOppRevealed] = useState(false);
  const [oppAttempts, setOppAttempts] = useState<number | null>(null);

  // Countdown timer
  const [timeLeftMs, setTimeLeftMs] = useState(Math.max(0, room.deadlineMs - Date.now()));

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = Math.max(0, room.deadlineMs - Date.now());
      setTimeLeftMs(remaining);
      if (remaining === 0 && step !== 'reveal_confirmed') {
        setStep('deadline_passed');
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [room.deadlineMs, step]);

  // Simulate opponent behavior for interactive testing
  useEffect(() => {
    const timer1 = setTimeout(() => {
      setOppCommitted(true);
    }, 4000);

    const timer2 = setTimeout(() => {
      setOppAttempts(Math.floor(Math.random() * 2) + 4); // 4 or 5 attempts
      setOppRevealed(true);
    }, 9000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // Settlement Check
  const checkSettlement = useCallback(() => {
    if (step === 'reveal_confirmed' && oppRevealed) {
      const myAttempts = guesses.length;
      const oppAtt = oppAttempts || 4;
      const pot = room.stakeAmount * 2;
      const netPayout = pot * 0.98; // 2% fee

      let winner = userAddress;
      if (oppAtt < myAttempts) {
        winner = room.creator.address === userAddress ? (room.opponent?.address || 'opponent') : room.creator.address;
      }
      onSettle(room.id, winner, netPayout);
      onEarnBadge('fair_square');
    }
  }, [step, oppRevealed, guesses.length, oppAttempts, room, userAddress, onSettle, onEarnBadge]);

  useEffect(() => {
    checkSettlement();
  }, [checkSettlement]);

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

    if (currentGuess.toUpperCase() === targetWord) {
      sound.playSuccess();
      setIsSolved(true);
    } else if (newGuesses.length >= 6) {
      sound.playError();
      setIsGameOver(true);
    } else {
      sound.playKeyLock();
    }
  };

  // Commit Action (Step 1/2)
  const handleLockAnswer = async () => {
    sound.playKeyClick();
    setStep('commit_pending');

    setTimeout(async () => {
      const tx = generateTxHash();
      setCommitTx(tx);
      sound.playKeyLock();
      setStep('commit_confirmed');
    }, 1800);
  };

  // Reveal Action (Step 2/2)
  const handleVerifyReveal = async () => {
    sound.playKeyClick();
    setStep('reveal_pending');

    setTimeout(() => {
      const tx = generateTxHash();
      setRevealTx(tx);
      sound.playKeyLock();
      setStep('reveal_confirmed');
    }, 2000);
  };

  // Format countdown
  const minutes = Math.floor(timeLeftMs / 60000);
  const seconds = Math.floor((timeLeftMs % 60000) / 1000);
  const timeFormatted = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  // Keyboard per-letter state calculation
  const keyStatuses: Record<string, 'correct' | 'present' | 'absent'> = {};
  guesses.forEach((guess) => {
    for (let i = 0; i < 5; i++) {
      const char = guess[i];
      if (targetWord[i] === char) {
        keyStatuses[char] = 'correct';
      } else if (targetWord.includes(char) && keyStatuses[char] !== 'correct') {
        keyStatuses[char] = 'present';
      } else if (!targetWord.includes(char)) {
        keyStatuses[char] = 'absent';
      }
    }
  });

  return (
    <div className="w-full max-w-2xl mx-auto py-2 px-3 space-y-4 text-left">
      {/* Top Header */}
      <div className="flex items-center justify-between p-3 bg-white border border-[#E9E6DC] rounded-2xl shadow-2xs">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-display font-bold text-[#6E6C8A] hover:text-[#2B2A4C] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Duels
        </button>

        <div className="text-center">
          <h2 className="font-display font-bold text-base text-[#2B2A4C] leading-none">
            Duel vs @{room.creator.username === userAddress ? 'maya' : room.creator.username}
          </h2>
          <span className="text-xs font-mono font-bold text-[#7C5CFC]">
            Staked: ${room.stakeAmount.toFixed(2)} USDC
          </span>
        </div>

        <div className="flex items-center gap-1 font-mono text-xs text-[#E8604F] bg-[#E8604F]/10 px-2.5 py-1 rounded-xl">
          <Clock className="w-3.5 h-3.5" />
          <span>{timeFormatted}</span>
        </div>
      </div>

      {/* Opponent Status Panel (Anti-Copy Design: Shows commitment status without exposing words/times) */}
      <div className="grid grid-cols-2 gap-3 p-3 bg-[#FCFBF8] border border-[#E9E6DC] rounded-2xl text-xs font-mono">
        <div className="p-2.5 bg-white border border-[#E9E6DC] rounded-xl space-y-1">
          <span className="text-[10px] text-[#6E6C8A] font-sans font-bold uppercase block">Your Status</span>
          <div className="flex items-center gap-1.5 text-[#2B2A4C]">
            <Lock className={`w-3.5 h-3.5 ${commitTx ? 'text-emerald-600' : 'text-[#6E6C8A]'}`} />
            <span>Lock (1/2): {commitTx ? 'LOCKED' : 'PENDING'}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[#2B2A4C]">
            <Unlock className={`w-3.5 h-3.5 ${revealTx ? 'text-emerald-600' : 'text-[#6E6C8A]'}`} />
            <span>Verify (2/2): {revealTx ? 'VERIFIED' : 'PENDING'}</span>
          </div>
        </div>

        <div className="p-2.5 bg-white border border-[#E9E6DC] rounded-xl space-y-1">
          <span className="text-[10px] text-[#6E6C8A] font-sans font-bold uppercase block">Opponent Status</span>
          <div className="flex items-center gap-1.5 text-[#2B2A4C]">
            <Lock className={`w-3.5 h-3.5 ${oppCommitted ? 'text-emerald-600' : 'text-[#6E6C8A]'}`} />
            <span>Lock (1/2): {oppCommitted ? 'LOCKED' : 'WAITING'}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[#2B2A4C]">
            <Unlock className={`w-3.5 h-3.5 ${oppRevealed ? 'text-emerald-600' : 'text-[#6E6C8A]'}`} />
            <span>Verify (2/2): {oppRevealed ? 'VERIFIED' : 'WAITING'}</span>
          </div>
        </div>
      </div>

      {/* Grid Canvas */}
      <div className="flex flex-col items-center gap-1.5 my-2">
        {Array.from({ length: 6 }).map((_, rowIndex) => {
          const isCurrent = rowIndex === guesses.length;
          const guessStr = isCurrent ? currentGuess : guesses[rowIndex] || '';

          return (
            <div
              key={rowIndex}
              className={`flex gap-1.5 ${isCurrent && isInvalidShake ? 'animate-shake' : ''}`}
            >
              {Array.from({ length: 5 }).map((_, colIndex) => {
                const letter = guessStr[colIndex] || '';
                let status: 'empty' | 'correct' | 'present' | 'absent' = 'empty';

                if (rowIndex < guesses.length) {
                  const targetChar = targetWord[colIndex];
                  if (letter === targetChar) status = 'correct';
                  else if (targetWord.includes(letter)) status = 'present';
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

      {/* Keyboard Controls if puzzle in progress */}
      {!isSolved && !isGameOver && (
        <Keyboard
          keyStatuses={keyStatuses}
          onChar={handleChar}
          onDelete={handleDelete}
          onEnter={handleEnter}
        />
      )}

      {/* Explicit Commit-Reveal Action Panel when solved */}
      {isSolved && (
        <div className="p-5 bg-white border-2 border-[#7C5CFC]/30 rounded-2xl shadow-md space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-[#FFB627]" />
              <h3 className="font-display font-bold text-lg text-[#2B2A4C]">
                Solved in {guesses.length} {guesses.length === 1 ? 'try' : 'tries'}!
              </h3>
            </div>
            <span className="px-2.5 py-1 bg-[#3DAA6D]/15 text-[#3DAA6D] text-xs font-mono font-bold rounded-lg">
              READY TO SETTLE
            </span>
          </div>

          {/* Explicit 7-State Status Banner */}
          <div className="p-3 bg-[#FCFBF8] border border-[#E9E6DC] rounded-xl font-mono text-xs text-[#2B2A4C] space-y-1">
            <div className="font-bold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#7C5CFC]" />
              {step === 'idle' && 'Ready to lock your answer hash on Solana.'}
              {step === 'commit_pending' && '1/2 Locking answer… waiting for wallet signature.'}
              {step === 'commit_confirmed' && 'Answer locked at block #294821. Ready to verify.'}
              {step === 'reveal_pending' && '2/2 Verifying answer… waiting for wallet signature.'}
              {step === 'reveal_confirmed' && 'Verified! Awaiting opponent reveal for settlement.'}
              {step === 'deadline_passed' && 'Room expired. Auto-settlement triggered.'}
            </div>
            <p className="text-[11px] font-sans text-[#6E6C8A]">
              Estimated network fee: <strong>$0.002 SOL</strong> · Non-custodial escrow
            </p>
          </div>

          {/* Action Stepper Buttons */}
          <div className="space-y-2 pt-1">
            {step === 'idle' && (
              <button
                type="button"
                onClick={handleLockAnswer}
                className="w-full py-3 px-4 bg-[#2B2A4C] hover:bg-[#1f1e38] text-white font-display font-bold text-sm rounded-xl cursor-pointer flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" /> Lock my answer hash (Step 1/2)
              </button>
            )}

            {step === 'commit_pending' && (
              <button
                type="button"
                disabled
                className="w-full py-3 px-4 bg-[#2B2A4C]/80 text-white font-display font-bold text-sm rounded-xl cursor-wait flex items-center justify-center gap-2 animate-pulse"
              >
                <RefreshCw className="w-4 h-4 animate-spin" /> Confirming Lock Signature (Step 1/2)...
              </button>
            )}

            {step === 'commit_confirmed' && (
              <button
                type="button"
                onClick={handleVerifyReveal}
                className="w-full py-3 px-4 bg-[#7C5CFC] hover:bg-[#6849e3] text-white font-display font-bold text-sm rounded-xl cursor-pointer flex items-center justify-center gap-2 shadow-xs"
              >
                <Unlock className="w-4 h-4" /> Reveal & Verify Answer (Step 2/2)
              </button>
            )}

            {step === 'reveal_pending' && (
              <button
                type="button"
                disabled
                className="w-full py-3 px-4 bg-[#7C5CFC]/80 text-white font-display font-bold text-sm rounded-xl cursor-wait flex items-center justify-center gap-2 animate-pulse"
              >
                <RefreshCw className="w-4 h-4 animate-spin" /> Verifying On-Chain Solution (Step 2/2)...
              </button>
            )}

            {step === 'reveal_confirmed' && (
              <div className="p-3 bg-[#3DAA6D]/15 text-[#3DAA6D] rounded-xl text-xs font-semibold flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 stroke-[3]" /> Solution Revealed. Match settled!
                </span>
                <button
                  type="button"
                  onClick={onBack}
                  className="px-3 py-1 bg-[#3DAA6D] text-white rounded-lg font-bold hover:bg-[#32925c] cursor-pointer"
                >
                  View Duel Results
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
