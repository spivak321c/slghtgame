import React, { useState } from 'react';
import { Lock, ShieldCheck, Key, ArrowRight, X } from 'lucide-react';
import { Tile } from './Tile';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartPractice: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  onStartPractice,
}) => {
  const [step, setStep] = useState(0);

  if (!isOpen) return null;

  const slides = [
    {
      title: 'Guess the 5-letter word',
      description: 'Six attempts to unlock the slot. No wallet connection needed to start playing right away.',
      visual: (
        <div className="flex gap-1.5 justify-center py-4">
          <Tile letter="S" status="correct" isVaultNotch />
          <Tile letter="T" status="correct" isVaultNotch />
          <Tile letter="A" status="present" isVaultNotch />
          <Tile letter="K" status="absent" isVaultNotch />
          <Tile letter="E" status="correct" isVaultNotch />
        </div>
      ),
    },
    {
      title: 'Attempt keys & deduction',
      description: 'Every guess turns a key from gold to gray. Colorblind-accessible icons show letter placement.',
      visual: (
        <div className="flex items-center justify-center gap-2 py-6 bg-[#FCFBF8] border border-[#E9E6DC] rounded-xl">
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-lg bg-[#FFB627]/20 border border-[#FFB627] text-[#FFB627] flex items-center justify-center"
              >
                <Key className="w-4 h-4 stroke-[2.2]" />
              </div>
            ))}
            {[5, 6].map((i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-lg bg-[#EFECE6] border border-[#D8D5CC] text-[#6E6C8A] opacity-50 flex items-center justify-center"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-[#6E6C8A]" />
              </div>
            ))}
          </div>
          <span className="text-xs font-mono font-semibold text-[#6E6C8A]">4 keys left</span>
        </div>
      ),
    },
    {
      title: 'Transparent on-chain verifiability',
      description: 'Solve daily words or stake 1v1 USDC duels. Every solution generates a SHA-256 cryptographic commitment on Solana.',
      visual: (
        <div className="p-4 bg-[#2B2A4C] text-white rounded-xl font-mono text-xs text-left space-y-1.5 border border-[#3DAA6D]/30">
          <div className="flex items-center justify-between text-[#FFB627] font-sans font-bold text-sm">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-[#3DAA6D]" /> On-Chain Commitment
            </span>
            <span className="text-[10px] bg-[#3DAA6D]/20 text-[#3DAA6D] px-2 py-0.5 rounded-md">VERIFIED</span>
          </div>
          <p className="text-slate-300 text-[11px] font-sans">
            Hash: <span className="text-emerald-400">sha256(WORD + SALT)</span>
          </p>
          <div className="bg-black/40 p-2 rounded text-[10px] text-slate-400 truncate">
            e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca4...
          </div>
        </div>
      ),
    },
  ];

  const handleNext = () => {
    if (step < slides.length - 1) {
      setStep(step + 1);
    } else {
      onStartPractice();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="relative w-full max-w-md bg-white border border-[#E9E6DC] rounded-2xl shadow-xl overflow-hidden p-6 text-center">
        {/* Top Header with Skip */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5 text-xs font-bold font-display uppercase tracking-wider text-[#FFB627]">
            <Lock className="w-4 h-4 stroke-[2.5]" /> Slotword Guide
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#6E6C8A] hover:text-[#2B2A4C] text-xs font-semibold flex items-center gap-1 cursor-pointer p-1 rounded-lg hover:bg-[#F4F1EA]"
          >
            Skip <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Visual Preview */}
        <div className="my-4 min-h-[140px] flex items-center justify-center">
          {slides[step].visual}
        </div>

        {/* Content */}
        <h3 className="font-display text-2xl font-bold text-[#2B2A4C] mb-2">
          {slides[step].title}
        </h3>
        <p className="text-sm text-[#6E6C8A] mb-6 min-h-[48px] px-2">
          {slides[step].description}
        </p>

        {/* Dot Pagination */}
        <div className="flex justify-center gap-2 mb-6">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setStep(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                step === idx ? 'w-6 bg-[#FFB627]' : 'w-2 bg-[#E9E6DC]'
              }`}
            />
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={handleNext}
            className="w-full py-3 px-4 bg-[#2B2A4C] hover:bg-[#1f1e38] text-white font-display font-bold text-base rounded-xl shadow-sm transition-transform active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
          >
            {step === slides.length - 1 ? (
              'Play a practice round'
            ) : (
              <>
                Next <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
