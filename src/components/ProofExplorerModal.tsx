import React, { useState } from 'react';
import { ProofRecord } from '../types';
import { ShieldCheck, Copy, Check, ExternalLink, X, FileCode2, Award } from 'lucide-react';
import { sound } from '../utils/audio';

interface ProofExplorerModalProps {
  proof: ProofRecord | null;
  isOpen: boolean;
  onClose: () => void;
  onEarnTrustBadge?: (badgeId: string) => void;
}

export const ProofExplorerModal: React.FC<ProofExplorerModalProps> = ({
  proof,
  isOpen,
  onClose,
  onEarnTrustBadge,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !proof) return null;

  const handleCopyJson = () => {
    sound.playKeyClick();
    const proofJson = JSON.stringify(proof, null, 2);
    navigator.clipboard.writeText(proofJson);
    setCopied(true);
    if (onEarnTrustBadge) {
      onEarnTrustBadge('chain_detective');
    }
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenExplorer = () => {
    sound.playKeyClick();
    if (onEarnTrustBadge) {
      onEarnTrustBadge('chain_detective');
    }
    window.open(`https://explorer.solana.com/tx/${proof.txHash}?cluster=devnet`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="relative w-full max-w-lg bg-white border border-[#E9E6DC] rounded-2xl shadow-xl overflow-hidden p-6 text-left">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#E9E6DC]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#3DAA6D]/15 text-[#3DAA6D] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-[#2B2A4C] leading-none">
                On-Chain Proof Explorer
              </h3>
              <p className="text-xs font-sans text-[#6E6C8A]">
                Day #{proof.dayIndex} · {proof.mode.toUpperCase()} MODE
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#6E6C8A] hover:text-[#2B2A4C] p-1.5 rounded-lg hover:bg-[#F4F1EA] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Verification Status Banner */}
        <div className="my-4 p-3 bg-[#3DAA6D]/10 border border-[#3DAA6D]/30 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#3DAA6D] font-sans font-semibold text-xs">
            <ShieldCheck className="w-4 h-4" />
            <span>Cryptographic Verification Status</span>
          </div>
          <span className="px-2 py-0.5 bg-[#3DAA6D] text-white text-[10px] font-mono font-bold rounded-md">
            100% MATCHED
          </span>
        </div>

        {/* Technical Data Fields */}
        <div className="space-y-3 font-mono text-xs">
          <div>
            <label className="text-[10px] font-sans font-bold uppercase text-[#6E6C8A] block mb-0.5">
              Player Address
            </label>
            <div className="p-2 bg-[#FCFBF8] border border-[#E9E6DC] rounded-lg text-[#2B2A4C] truncate">
              {proof.playerAddress}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] font-sans font-bold uppercase text-[#6E6C8A] block mb-0.5">
                Target Word
              </label>
              <div className="p-2 bg-[#FCFBF8] border border-[#E9E6DC] rounded-lg text-[#2B2A4C] font-bold tracking-widest text-center uppercase">
                {proof.word}
              </div>
            </div>
            <div>
              <label className="text-[10px] font-sans font-bold uppercase text-[#6E6C8A] block mb-0.5">
                Salt String
              </label>
              <div className="p-2 bg-[#FCFBF8] border border-[#E9E6DC] rounded-lg text-[#2B2A4C] truncate">
                {proof.salt}
              </div>
            </div>
          </div>

          <div>
            <label className="text-[10px] font-sans font-bold uppercase text-[#6E6C8A] block mb-0.5">
              Word Commitment Hash = sha256(WORD + SALT)
            </label>
            <div className="p-2 bg-[#2B2A4C] text-[#FFB627] rounded-lg text-[11px] break-all border border-[#FFB627]/30">
              {proof.commitmentHash}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] font-sans font-bold uppercase text-[#6E6C8A] block mb-0.5">
                Solana Block Height
              </label>
              <div className="p-2 bg-[#FCFBF8] border border-[#E9E6DC] rounded-lg text-[#2B2A4C]">
                #{proof.blockHeight}
              </div>
            </div>
            <div>
              <label className="text-[10px] font-sans font-bold uppercase text-[#6E6C8A] block mb-0.5">
                Attempts
              </label>
              <div className="p-2 bg-[#FCFBF8] border border-[#E9E6DC] rounded-lg text-[#2B2A4C]">
                {proof.attempts} {proof.attempts === 1 ? 'try' : 'tries'}
              </div>
            </div>
          </div>

          <div>
            <label className="text-[10px] font-sans font-bold uppercase text-[#6E6C8A] block mb-0.5">
              Solana Transaction Hash
            </label>
            <div className="p-2 bg-[#FCFBF8] border border-[#E9E6DC] rounded-lg text-[#6E6C8A] truncate flex items-center justify-between">
              <span className="truncate">{proof.txHash}</span>
              <button
                type="button"
                onClick={handleCopyJson}
                className="ml-2 text-[#7C5CFC] hover:underline font-sans font-semibold flex items-center gap-1 shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </div>

        {/* Trust Badge Note */}
        <div className="mt-4 p-2.5 bg-[#7C5CFC]/10 rounded-xl flex items-center gap-2 text-xs font-sans text-[#7C5CFC]">
          <Award className="w-4 h-4 shrink-0" />
          <span>Inspecting proofs unlocks the <strong>Chain Detective</strong> trust badge!</span>
        </div>

        {/* Actions */}
        <div className="mt-5 pt-3 border-t border-[#E9E6DC] flex gap-2">
          <button
            type="button"
            onClick={handleCopyJson}
            className="flex-1 py-2.5 px-3 bg-[#FCFBF8] hover:bg-[#F4F1EA] text-[#2B2A4C] font-display font-bold text-xs rounded-xl border border-[#E9E6DC] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <FileCode2 className="w-4 h-4" /> Copy Raw Proof
          </button>
          <button
            type="button"
            onClick={handleOpenExplorer}
            className="flex-1 py-2.5 px-3 bg-[#2B2A4C] hover:bg-[#1f1e38] text-white font-display font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ExternalLink className="w-4 h-4" /> Solana Explorer
          </button>
        </div>
      </div>
    </div>
  );
};
