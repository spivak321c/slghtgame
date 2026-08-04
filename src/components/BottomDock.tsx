import React from 'react';
import { motion } from 'motion/react';
import { Home, Calendar, Dumbbell, Swords, Trophy, Award } from 'lucide-react';
import { sound } from '../utils/audio';

interface BottomDockProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  activeColor: string;
  activeBg: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home, activeColor: 'text-[#2B2A4C]', activeBg: 'bg-[#2B2A4C]/10' },
  { id: 'daily', label: 'Daily', icon: Calendar, activeColor: 'text-[#3DAA6D]', activeBg: 'bg-[#3DAA6D]/10' },
  { id: 'practice', label: 'Practice', icon: Dumbbell, activeColor: 'text-[#3B82F6]', activeBg: 'bg-[#3B82F6]/10' },
  { id: 'duels', label: 'Duels', icon: Swords, activeColor: 'text-[#E8604F]', activeBg: 'bg-[#E8604F]/10' },
  { id: 'leaderboard', label: 'Ranks', icon: Trophy, activeColor: 'text-[#FFB627]', activeBg: 'bg-[#FFB627]/15' },
  { id: 'profile', label: 'Profile', icon: Award, activeColor: 'text-[#7C5CFC]', activeBg: 'bg-[#7C5CFC]/10' },
];

export const BottomDock: React.FC<BottomDockProps> = ({ activeTab, setActiveTab }) => {
  const handleTabClick = (id: string) => {
    if (activeTab !== id) {
      sound.playKeyClick();
      setActiveTab(id);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#FFFCF7]/95 backdrop-blur-md border-t-2 border-[#E7DCCB] shadow-[0_-4px_20px_rgba(61,52,47,0.08)] pb-safe px-1">
      <div className="max-w-md mx-auto flex items-center justify-around h-16 py-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <motion.button
              key={item.id}
              type="button"
              whileTap={{ scale: 0.88 }}
              onClick={() => handleTabClick(item.id)}
              className={`relative flex flex-col items-center justify-center flex-1 h-full min-w-[52px] py-1 px-1 rounded-2xl transition-colors cursor-pointer select-none touch-manipulation ${
                isActive ? item.activeBg : 'hover:bg-[#F4F1EA]/60'
              }`}
            >
              <div className="relative flex items-center justify-center">
                <Icon
                  className={`w-5 h-5 transition-transform duration-200 ${
                    isActive ? `${item.activeColor} scale-110 stroke-[2.5]` : 'text-[#8E8C9A] stroke-[1.8]'
                  }`}
                />
              </div>

              <span
                className={`text-[10px] font-sans font-extrabold tracking-tight mt-0.5 transition-colors ${
                  isActive ? item.activeColor : 'text-[#8E8C9A]'
                }`}
              >
                {item.label}
              </span>

              {/* Framer Motion Active Indicator Dot */}
              {isActive && (
                <motion.div
                  layoutId="activeDockDot"
                  className={`absolute -bottom-1 w-1.5 h-1.5 rounded-full ${
                    item.id === 'home'
                      ? 'bg-[#2B2A4C]'
                      : item.id === 'daily'
                      ? 'bg-[#3DAA6D]'
                      : item.id === 'practice'
                      ? 'bg-[#3B82F6]'
                      : item.id === 'duels'
                      ? 'bg-[#E8604F]'
                      : item.id === 'leaderboard'
                      ? 'bg-[#FFB627]'
                      : 'bg-[#7C5CFC]'
                  }`}
                  transition={{
                    type: 'spring',
                    stiffness: 400,
                    damping: 30,
                  }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
