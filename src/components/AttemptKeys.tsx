import React from 'react';
import { Key } from 'lucide-react';

interface AttemptKeysProps {
  maxAttempts?: number;
  usedAttempts: number;
}

export const AttemptKeys: React.FC<AttemptKeysProps> = ({
  maxAttempts = 6,
  usedAttempts,
}) => {
  const keysLeft = Math.max(0, maxAttempts - usedAttempts);

  return (
    <div className="flex items-center justify-center gap-2 py-2 px-3 bg-[#FCFBF8] border border-[#E9E6DC] rounded-xl shadow-xs">
      <div className="flex items-center gap-1.5">
        {Array.from({ length: maxAttempts }).map((_, index) => {
          const isRemaining = index < keysLeft;
          return (
            <div
              key={index}
              title={isRemaining ? `Key #${index + 1} Available` : `Key #${index + 1} Used`}
              className={`flex items-center justify-center w-7 h-7 rounded-lg transition-all duration-300 ${
                isRemaining
                  ? 'bg-[#FFB627]/20 border border-[#FFB627] text-[#FFB627] scale-100'
                  : 'bg-[#EFECE6] border border-[#D8D5CC] text-[#6E6C8A] opacity-50 scale-95'
              }`}
            >
              {isRemaining ? (
                <Key className="w-4 h-4 stroke-[2.2]" />
              ) : (
                <div className="w-2 h-2 rounded-full bg-[#6E6C8A]" />
              )}
            </div>
          );
        })}
      </div>
      <span className="text-xs font-semibold text-[#6E6C8A] font-mono ml-1">
        {keysLeft} {keysLeft === 1 ? 'key' : 'keys'} left
      </span>
    </div>
  );
};
