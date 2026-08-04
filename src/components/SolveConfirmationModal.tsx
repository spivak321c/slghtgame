import React, { useState, useEffect } from 'react';
import { Lock, ShieldCheck, Share2, ExternalLink, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import { sound } from '../utils/audio';

interface SolveConfirmationModalProps {
  isOpen: boolean;
  attempts: number;
  word: string;
  dayIndex: number;
  txHash: string;
  onClose: () => void;
  onOpenExplorer: () => void;
  onEarnBadge: (badgeId: string) => void;
}

export const SolveConfirmationModal: React.FC<SolveConfirmationModalProps> = ({
  isOpen,
  attempts,
  word,
  dayIndex,
  txHash,
  onClose,
  onOpenExplorer,
  onEarnBadge,
}) => {
  const [step, setStep] = useState<'locking' | 'confirmed'>('locking');
  const [shared, setShared] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setStep('locking');
      const timer = setTimeout(() => {
        sound.playKeyLock();
        setStep('confirmed');
        onEarnBadge('chain_detective');
      }, 1600);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onEarnBadge]);

  if (!isOpen) return null;

  const handleShare = () => {
    sound.playKeyClick();
    const shareText = `Slotword Day #${dayIndex}\nSolved in ${attempts}/6 tries 🔑\nOn-chain proof: https://explorer.solana.com/tx/${txHash}\nhttps://slotword.app`;
    navigator.clipboard.writeText(shareText);
    setShared(true);
    setTimeout(() => setShared(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="relative w-full max-w-md bg-white border border-[#E9E6DC] rounded-2xl shadow-xl overflow-hidden p-6 text-center">
        {step === 'locking' ? (
          <div className="py-6 space-y-4">
            {/* Vault Door Illustration */}
            <div className="relative w-20 h-20 mx-auto bg-[#FFB627] rounded-2xl vault-notch flex items-center justify-center shadow-md animate-pulse">
              <Lock className="w-10 h-10 text-[#2B2A4C] stroke-[2.5]" />
            </div>

            <div className="space-y-1">
              <h3 className="font-display font-bold text-2xl text-[#2B2A4C]">
                Solved in {attempts} {attempts === 1 ? 'try' : 'tries'}. Nice!
              </h3>
              <p className="text-sm font-sans text-[#6E6C8A]">
                Locking your solution on-chain…
              </p>
            </div>

            {/* Plain language state indicator */}
            <div className="p-3 bg-[#FCFBF8] border border-[#E9E6DC] rounded-xl font-mono text-xs text-[#2B2A4C] flex items-center justify-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#7C5CFC] animate-ping" />
              <span>[ waiting for wallet signature ]</span>
            </div>

            <p className="text-xs text-[#6E6C8A] px-4 font-sans">
              Once confirmed: this attempt count is permanent and publicly checkable after midnight UTC.
            </p>
          </div>
        ) : (
          <div className="py-4 space-y-4">
            {/* Confirmed Icon */}
            <div className="w-16 h-16 mx-auto bg-[#3DAA6D]/15 text-[#3DAA6D] rounded-full flex items-center justify-center shadow-xs">
              <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#3DAA6D]/15 text-[#3DAA6D] rounded-full font-mono text-xs font-bold mb-2">
                <ShieldCheck className="w-3.5 h-3.5" /> LOCKED ON SOLANA
              </div>
              <h3 className="font-display font-bold text-2xl text-[#2B2A4C]">
                Day #{dayIndex} Solved in {attempts} {attempts === 1 ? 'try' : 'tries'}
              </h3>
              <p className="text-xs font-mono text-[#6E6C8A] mt-1">
                Word: <strong className="text-[#2B2A4C]">{word}</strong> · Tx: {txHash.slice(0, 12)}…
              </p>
            </div>

            {/* Badge Unlocked Notification Card */}
            <div className="p-3 bg-[#FFB627]/15 border border-[#FFB627]/40 rounded-xl text-left flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#FFB627] text-[#2B2A4C] flex items-center justify-center shrink-0 font-bold">
                <Award className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <span className="font-display font-bold text-xs text-[#2B2A4C] block">
                  🏅 New Badge: Chain Detective
                </span>
                <span className="text-[11px] font-sans text-[#6E6C8A] block">
                  You verified your first on-chain proof commitment!
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={onOpenExplorer}
                  className="py-2.5 px-3 bg-[#FCFBF8] hover:bg-[#F4F1EA] text-[#2B2A4C] font-display font-bold text-xs rounded-xl border border-[#E9E6DC] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#7C5CFC]" /> View Explorer
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="py-2.5 px-3 bg-[#7C5CFC] hover:bg-[#6849e3] text-white font-display font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" /> {shared ? 'Copied!' : 'Share Result'}
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 px-4 bg-[#2B2A4C] hover:bg-[#1f1e38] text-white font-display font-bold text-sm rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
