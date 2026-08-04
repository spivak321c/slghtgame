import React, { useState } from 'react';
import { DuelRoom } from '../types';
import { Swords, Copy, Check, ShieldCheck, X, Link as LinkIcon } from 'lucide-react';
import { sound } from '../utils/audio';
import { generateSalt, generateTxHash } from '../utils/crypto';
import { getRandomPracticeWord } from '../data/words';

interface CreateDuelModalProps {
  isOpen: boolean;
  userAddress: string;
  username: string;
  onClose: () => void;
  onCreateRoom: (room: DuelRoom) => void;
}

export const CreateDuelModal: React.FC<CreateDuelModalProps> = ({
  isOpen,
  userAddress,
  username,
  onClose,
  onCreateRoom,
}) => {
  const [selectedStake, setSelectedStake] = useState<number | null>(null);
  const [customStake, setCustomStake] = useState('');
  const [createdRoomLink, setCreatedRoomLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const getActiveStake = (): number => {
    if (selectedStake !== null) return selectedStake;
    const parsed = parseFloat(customStake);
    return !isNaN(parsed) && parsed > 0 ? parsed : 0;
  };

  const handleCreate = () => {
    sound.playKeyLock();
    const stake = getActiveStake();
    if (stake <= 0) return;

    const roomId = 'room_' + generateSalt(8).toLowerCase();
    const secretWord = getRandomPracticeWord();
    const txHash = generateTxHash();

    const newRoom: DuelRoom = {
      id: roomId,
      creator: {
        address: userAddress,
        username: username,
      },
      stakeAmount: stake,
      createdAt: 'just now',
      status: 'open',
      wordHash: txHash,
      solutionWord: secretWord,
      creatorState: {
        committed: true,
        revealed: false,
        commitTx: txHash,
      },
      opponentState: {
        committed: false,
        revealed: false,
      },
      deadlineMs: Date.now() + 900000, // 15 mins
    };

    onCreateRoom(newRoom);
    const link = `https://slotword.app/duel/${roomId}`;
    setCreatedRoomLink(link);
  };

  const handleCopyLink = () => {
    sound.playKeyClick();
    if (createdRoomLink) {
      navigator.clipboard.writeText(createdRoomLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const activeStake = getActiveStake();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="relative w-full max-w-md bg-white border border-[#E9E6DC] rounded-2xl shadow-xl overflow-hidden p-6 text-left">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#E9E6DC]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#7C5CFC]/15 text-[#7C5CFC] flex items-center justify-center">
              <Swords className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-[#2B2A4C] leading-none">
                Create a 1v1 Staked Duel
              </h3>
              <p className="text-xs font-sans text-[#6E6C8A]">
                Skill-based match on Solana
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

        {createdRoomLink ? (
          <div className="py-6 space-y-4 text-center">
            <div className="w-12 h-12 mx-auto bg-[#3DAA6D]/15 text-[#3DAA6D] rounded-full flex items-center justify-center">
              <Check className="w-6 h-6 stroke-[3]" />
            </div>
            <div>
              <h4 className="font-display font-bold text-xl text-[#2B2A4C]">
                Duel Room Created!
              </h4>
              <p className="text-xs text-[#6E6C8A] font-sans">
                Staked: <strong>${activeStake.toFixed(2)} USDC</strong> · Share link to invite opponent
              </p>
            </div>

            <div className="p-3 bg-[#FCFBF8] border border-[#E9E6DC] rounded-xl font-mono text-xs text-[#2B2A4C] flex items-center justify-between">
              <span className="truncate">{createdRoomLink}</span>
              <button
                type="button"
                onClick={handleCopyLink}
                className="ml-2 py-1 px-2 bg-[#7C5CFC] hover:bg-[#6849e3] text-white rounded-lg font-sans font-bold text-xs flex items-center gap-1 cursor-pointer shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy Link'}
              </button>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 bg-[#2B2A4C] text-white font-display font-bold text-sm rounded-xl cursor-pointer"
              >
                Go to Duel Arena
              </button>
            </div>
          </div>
        ) : (
          <div className="py-4 space-y-4">
            {/* Stake Selection */}
            <div>
              <label className="text-xs font-bold text-[#6E6C8A] uppercase block mb-2">
                Choose your stake (No default pre-selected)
              </label>
              <div className="grid grid-cols-4 gap-2 mb-2">
                {[1, 2, 5, 10].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setSelectedStake(amt);
                      setCustomStake('');
                    }}
                    className={`py-2.5 rounded-xl font-display font-bold text-sm border transition-all cursor-pointer ${
                      selectedStake === amt
                        ? 'bg-[#7C5CFC] text-white border-[#7C5CFC] shadow-xs'
                        : 'bg-[#FCFBF8] text-[#2B2A4C] border-[#E9E6DC] hover:bg-[#F4F1EA]'
                    }`}
                  >
                    ${amt}
                  </button>
                ))}
              </div>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-xs font-mono font-bold text-[#6E6C8A]">
                  Custom $:
                </span>
                <input
                  type="number"
                  value={customStake}
                  onChange={(e) => {
                    setCustomStake(e.target.value);
                    setSelectedStake(null);
                  }}
                  placeholder="Enter custom USDC stake..."
                  className="w-full pl-22 pr-3 py-2 border border-[#E9E6DC] rounded-xl font-mono text-xs focus:outline-none focus:border-[#7C5CFC]"
                />
              </div>
            </div>

            {/* Platform Fee & Rules Note */}
            <div className="p-3 bg-[#FCFBF8] border border-[#E9E6DC] rounded-xl text-xs space-y-1.5 text-[#6E6C8A]">
              <div className="flex items-center gap-1.5 font-bold text-[#2B2A4C]">
                <ShieldCheck className="w-4 h-4 text-[#3DAA6D]" /> Platform Escrow Terms
              </div>
              <p>
                Winner takes the total pot, minus a <strong>2% platform protocol fee</strong>. Both players solve a word unique to this room.
              </p>
            </div>

            {/* Actions */}
            <div className="pt-2">
              <button
                type="button"
                disabled={activeStake <= 0}
                onClick={handleCreate}
                className={`w-full py-3.5 px-4 font-display font-bold text-sm rounded-xl flex items-center justify-center gap-2 transition-all shadow-xs ${
                  activeStake > 0
                    ? 'bg-[#2B2A4C] hover:bg-[#1f1e38] text-white cursor-pointer active:scale-[0.98]'
                    : 'bg-[#E9E6DC] text-[#6E6C8A] cursor-not-allowed'
                }`}
              >
                <LinkIcon className="w-4 h-4" /> Create and Share Duel Link (${activeStake.toFixed(2)} USDC)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
