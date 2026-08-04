import React, { useState } from 'react';
import { PlayerProfile } from '../types';
import { ShieldAlert, Clock, Sliders, CheckCircle } from 'lucide-react';
import { sound } from '../utils/audio';

interface PlayMindfullyCardProps {
  profile: PlayerProfile;
  onUpdateLimit: (newLimit: number) => void;
  onSetCoolOff: (hours: number) => void;
}

export const PlayMindfullyCard: React.FC<PlayMindfullyCardProps> = ({
  profile,
  onUpdateLimit,
  onSetCoolOff,
}) => {
  const [isEditingLimit, setIsEditingLimit] = useState(false);
  const [limitInput, setLimitInput] = useState(profile.weeklyStakeLimit.toString());
  const [coolOffSuccess, setCoolOffSuccess] = useState<string | null>(null);

  const percentage = Math.min(
    100,
    Math.round((profile.weeklyStakeCurrent / profile.weeklyStakeLimit) * 100)
  );

  const handleSaveLimit = () => {
    sound.playKeyClick();
    const parsed = parseFloat(limitInput);
    if (!isNaN(parsed) && parsed > 0) {
      onUpdateLimit(parsed);
      setIsEditingLimit(false);
    }
  };

  const handleCoolOffClick = (hours: number) => {
    sound.playKeyLock();
    onSetCoolOff(hours);
    const label = hours === 1 ? '1 hour' : hours === 24 ? '24 hours' : '7 days';
    setCoolOffSuccess(`Voluntary break active for ${label}. Duel stakes temporarily paused.`);
    setTimeout(() => setCoolOffSuccess(null), 4000);
  };

  return (
    <div className="p-5 bg-white border border-[#E9E6DC] rounded-2xl shadow-xs space-y-4 text-left">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#7C5CFC]/15 text-[#7C5CFC] flex items-center justify-center">
            <ShieldAlert className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <h3 className="font-display font-bold text-base text-[#2B2A4C]">
              Play Mindfully
            </h3>
            <p className="text-xs font-sans text-[#6E6C8A]">
              Responsible staking controls & limits
            </p>
          </div>
        </div>
      </div>

      {/* Meter Bar */}
      <div className="p-4 bg-[#FCFBF8] border border-[#E9E6DC] rounded-xl space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-[#6E6C8A]">This week's duel stakes:</span>
          <span className="font-mono font-bold text-[#2B2A4C]">
            ${profile.weeklyStakeCurrent.toFixed(2)} of ${profile.weeklyStakeLimit.toFixed(2)} limit
          </span>
        </div>

        {/* Meter progress bar */}
        <div className="w-full h-3 bg-[#E9E6DC] rounded-full overflow-hidden">
          <div
            style={{ width: `${percentage}%` }}
            className={`h-full transition-all duration-500 rounded-full ${
              percentage > 85 ? 'bg-[#E8604F]' : 'bg-[#7C5CFC]'
            }`}
          />
        </div>

        <p className="text-[11px] font-sans text-[#6E6C8A]">
          Stakes are always displayed directly in <strong>USDC and USD</strong> — never obscured as internal "credits" or "gems".
        </p>
      </div>

      {/* Interactive Controls */}
      <div className="space-y-3 pt-1">
        {/* Limit Setter */}
        {isEditingLimit ? (
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={limitInput}
              onChange={(e) => setLimitInput(e.target.value)}
              className="px-3 py-2 border border-[#E9E6DC] rounded-xl font-mono text-sm w-32 focus:outline-none focus:border-[#7C5CFC]"
              placeholder="e.g. 25"
            />
            <button
              type="button"
              onClick={handleSaveLimit}
              className="py-2 px-4 bg-[#2B2A4C] hover:bg-[#1f1e38] text-white font-display font-bold text-xs rounded-xl cursor-pointer"
            >
              Save Limit
            </button>
            <button
              type="button"
              onClick={() => setIsEditingLimit(false)}
              className="py-2 px-3 text-[#6E6C8A] hover:text-[#2B2A4C] font-display text-xs cursor-pointer"
            >
              Cancel
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={() => setIsEditingLimit(true)}
              className="text-[#7C5CFC] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5" /> Adjust Weekly Limit
            </button>
          </div>
        )}

        {/* Take a Break buttons */}
        <div>
          <label className="text-[11px] font-bold text-[#6E6C8A] uppercase block mb-1.5">
            Take a Voluntary Break (Cool-off)
          </label>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleCoolOffClick(1)}
              className="py-2 px-2 bg-[#FCFBF8] hover:bg-[#F4F1EA] text-[#2B2A4C] font-display font-bold text-xs rounded-xl border border-[#E9E6DC] flex items-center justify-center gap-1 cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5 text-[#6E6C8A]" /> 1 Hour
            </button>
            <button
              type="button"
              onClick={() => handleCoolOffClick(24)}
              className="py-2 px-2 bg-[#FCFBF8] hover:bg-[#F4F1EA] text-[#2B2A4C] font-display font-bold text-xs rounded-xl border border-[#E9E6DC] flex items-center justify-center gap-1 cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5 text-[#6E6C8A]" /> 24 Hours
            </button>
            <button
              type="button"
              onClick={() => handleCoolOffClick(168)}
              className="py-2 px-2 bg-[#FCFBF8] hover:bg-[#F4F1EA] text-[#2B2A4C] font-display font-bold text-xs rounded-xl border border-[#E9E6DC] flex items-center justify-center gap-1 cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5 text-[#6E6C8A]" /> 7 Days
            </button>
          </div>
        </div>

        {coolOffSuccess && (
          <div className="p-3 bg-[#3DAA6D]/15 text-[#3DAA6D] rounded-xl text-xs font-semibold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 shrink-0" />
            <span>{coolOffSuccess}</span>
          </div>
        )}
      </div>
    </div>
  );
};
