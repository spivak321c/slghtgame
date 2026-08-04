import React, { useState } from 'react';
import { PlayerProfile } from '../types';
import { Wallet, Copy, Check, RefreshCw, PlusCircle, LogOut, ShieldCheck, X } from 'lucide-react';
import { sound } from '../utils/audio';

interface WalletModalProps {
  isOpen: boolean;
  profile: PlayerProfile;
  onClose: () => void;
  onTopUpUsdc: (amount: number) => void;
  onDisconnect: () => void;
}

export const WalletModal: React.FC<WalletModalProps> = ({
  isOpen,
  profile,
  onClose,
  onTopUpUsdc,
  onDisconnect,
}) => {
  const [copied, setCopied] = useState(false);
  const [network, setNetwork] = useState<'devnet' | 'mainnet'>('devnet');

  if (!isOpen) return null;

  const handleCopy = () => {
    sound.playKeyClick();
    navigator.clipboard.writeText(profile.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFaucet = () => {
    sound.playKeyLock();
    onTopUpUsdc(10);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="relative w-full max-w-md bg-white border border-[#E9E6DC] rounded-2xl shadow-xl overflow-hidden p-6 text-left">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#E9E6DC]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#3DAA6D]/15 text-[#3DAA6D] flex items-center justify-center">
              <Wallet className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-[#2B2A4C] leading-none">
                Web3 Wallet Manager
              </h3>
              <p className="text-xs font-sans text-[#6E6C8A]">
                Solana Connected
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

        {/* Balance Card */}
        <div className="my-4 p-4 bg-[#2B2A4C] text-white rounded-xl space-y-2 border border-[#3DAA6D]/30">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Staking Balance</span>
            <span className="font-mono text-[11px] bg-white/10 px-2 py-0.5 rounded text-emerald-300">
              {network.toUpperCase()}
            </span>
          </div>
          <div className="flex items-baseline justify-between">
            <div className="font-display font-extrabold text-3xl text-white">
              ${profile.usdcBalance.toFixed(2)} <span className="text-sm font-sans font-normal text-slate-300">USDC</span>
            </div>
            <button
              type="button"
              onClick={handleFaucet}
              className="py-1.5 px-2.5 bg-[#3DAA6D] hover:bg-[#32925c] text-white font-sans font-bold text-xs rounded-lg flex items-center gap-1 transition-transform active:scale-95 cursor-pointer shadow-xs"
            >
              <PlusCircle className="w-3.5 h-3.5" /> Faucet +$10
            </button>
          </div>
        </div>

        {/* Wallet Address Field */}
        <div className="space-y-3 font-sans text-xs">
          <div>
            <label className="text-[10px] font-bold uppercase text-[#6E6C8A] block mb-1">
              Public Key / Address
            </label>
            <div className="p-2.5 bg-[#FCFBF8] border border-[#E9E6DC] rounded-xl font-mono text-xs text-[#2B2A4C] flex items-center justify-between">
              <span className="truncate">{profile.address}</span>
              <button
                type="button"
                onClick={handleCopy}
                className="ml-2 text-[#7C5CFC] hover:underline font-semibold flex items-center gap-1 shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Network Switcher */}
          <div>
            <label className="text-[10px] font-bold uppercase text-[#6E6C8A] block mb-1">
              Solana Cluster
            </label>
            <div className="grid grid-cols-2 gap-2 p-1 bg-[#FCFBF8] border border-[#E9E6DC] rounded-xl font-mono text-xs">
              <button
                type="button"
                onClick={() => setNetwork('devnet')}
                className={`py-1.5 rounded-lg font-bold text-center transition-colors cursor-pointer ${
                  network === 'devnet' ? 'bg-[#2B2A4C] text-white' : 'text-[#6E6C8A] hover:text-[#2B2A4C]'
                }`}
              >
                Solana Devnet
              </button>
              <button
                type="button"
                onClick={() => setNetwork('mainnet')}
                className={`py-1.5 rounded-lg font-bold text-center transition-colors cursor-pointer ${
                  network === 'mainnet' ? 'bg-[#2B2A4C] text-white' : 'text-[#6E6C8A] hover:text-[#2B2A4C]'
                }`}
              >
                Mainnet Simulation
              </button>
            </div>
          </div>

          <div className="p-3 bg-[#FCFBF8] border border-[#E9E6DC] rounded-xl flex items-center gap-2 text-[#6E6C8A]">
            <ShieldCheck className="w-4 h-4 text-[#3DAA6D] shrink-0" />
            <p className="text-[11px]">
              Non-custodial escrow for 1v1 duels. Your solution key remains encrypted locally until reveal step.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 pt-3 border-t border-[#E9E6DC] flex justify-between gap-2">
          <button
            type="button"
            onClick={onDisconnect}
            className="py-2.5 px-4 bg-[#E8604F]/10 hover:bg-[#E8604F]/20 text-[#E8604F] font-display font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Disconnect Wallet
          </button>
          <button
            type="button"
            onClick={onClose}
            className="py-2.5 px-5 bg-[#2B2A4C] hover:bg-[#1f1e38] text-white font-display font-bold text-xs rounded-xl cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
