/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  GameMode,
  LeaderboardEntry,
  PlayerProfile,
  ProofRecord,
  DuelRoom,
  Badge,
} from './types';
import {
  INITIAL_LEADERBOARD,
  INITIAL_PLAYER_PROFILE,
  INITIAL_DUEL_ROOMS,
} from './data/initialData';
import { getDailyWord, getCurrentDayIndex } from './data/words';
import { Header } from './components/Header';
import { HomeView } from './views/HomeView';
import { PuzzleView } from './views/PuzzleView';
import { DuelsView } from './views/DuelsView';
import { LeaderboardViewPage } from './views/LeaderboardViewPage';
import { ProfileView } from './views/ProfileView';
import { OnboardingModal } from './components/OnboardingModal';
import { ProofExplorerModal } from './components/ProofExplorerModal';
import { SolveConfirmationModal } from './components/SolveConfirmationModal';
import { WalletModal } from './components/WalletModal';
import { CreateDuelModal } from './components/CreateDuelModal';
import { DuelRoomComponent } from './components/DuelRoomComponent';
import { BottomDock } from './components/BottomDock';
import { createWordCommitment, generateSalt, generateTxHash } from './utils/crypto';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [profile, setProfile] = useState<PlayerProfile>(INITIAL_PLAYER_PROFILE);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(INITIAL_LEADERBOARD);
  const [duelRooms, setDuelRooms] = useState<DuelRoom[]>(INITIAL_DUEL_ROOMS);
  const [activeDuelRoom, setActiveDuelRoom] = useState<DuelRoom | null>(null);

  // Sound muting
  const [isMuted, setIsMuted] = useState(false);

  // Modals state
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isWalletOpen, setIsWalletOpen] = useState(false);
  const [isCreateDuelOpen, setIsCreateDuelOpen] = useState(false);

  // Proof Explorer state
  const [selectedProof, setSelectedProof] = useState<ProofRecord | null>(null);
  const [isProofExplorerOpen, setIsProofExplorerOpen] = useState(false);

  // Daily Solve confirmation modal state
  const [dailySolveModalData, setDailySolveModalData] = useState<{
    isOpen: boolean;
    attempts: number;
    word: string;
    dayIndex: number;
    txHash: string;
  }>({
    isOpen: false,
    attempts: 0,
    word: '',
    dayIndex: 214,
    txHash: '',
  });

  const [dailySolved, setDailySolved] = useState(false);
  const [dailyAttempts, setDailyAttempts] = useState<number | undefined>(undefined);

  const currentDayIndex = getCurrentDayIndex();
  const dailySolutionWord = getDailyWord(currentDayIndex);

  // Show onboarding guide on first load if not seen
  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem('slotword_onboarding');
    if (!hasSeenOnboarding) {
      setIsOnboardingOpen(true);
    }
  }, []);

  const handleCloseOnboarding = () => {
    localStorage.setItem('slotword_onboarding', 'true');
    setIsOnboardingOpen(false);
  };

  const handleStartPracticeFromOnboarding = () => {
    handleCloseOnboarding();
    setActiveTab('practice');
  };

  // Badge award trigger
  const handleEarnBadge = (badgeId: string) => {
    setProfile((prev) => {
      const updatedBadges = prev.badges.map((badge) => {
        if (badge.id === badgeId && !badge.earned) {
          return {
            ...badge,
            earned: true,
            earnedAt: new Date().toISOString().split('T')[0],
          };
        }
        return badge;
      });
      return { ...prev, badges: updatedBadges };
    });
  };

  // Daily Solve complete
  const handleDailySolveComplete = async (attempts: number, word: string) => {
    const salt = generateSalt(12);
    const commitmentHash = await createWordCommitment(word, salt);
    const txHash = generateTxHash();

    setDailySolved(true);
    setDailyAttempts(attempts);

    // Save proof record
    const proof: ProofRecord = {
      id: 'proof_' + Date.now(),
      dayIndex: currentDayIndex,
      word: word,
      salt: salt,
      commitmentHash: commitmentHash,
      txHash: txHash,
      blockHeight: 2948210 + currentDayIndex,
      timestamp: new Date().toISOString(),
      playerAddress: profile.address,
      attempts: attempts,
      verifiedCount: 1,
      mode: 'daily',
    };

    setSelectedProof(proof);

    // Open confirmation modal
    setDailySolveModalData({
      isOpen: true,
      attempts,
      word,
      dayIndex: currentDayIndex,
      txHash,
    });

    // Update leaderboard entry
    setLeaderboard((prev) =>
      prev.map((e) =>
        e.isCurrentUser
          ? {
              ...e,
              attempts: attempts,
              txHash: txHash,
            }
          : e
      )
    );
  };

  // Open Proof Explorer for any entry
  const handleInspectLeaderboardProof = async (entry: LeaderboardEntry) => {
    const salt = generateSalt(12);
    const commitmentHash = await createWordCommitment(dailySolutionWord, salt);

    const proof: ProofRecord = {
      id: 'proof_leaderboard_' + entry.rank,
      dayIndex: entry.dayIndex,
      word: dailySolutionWord,
      salt: salt,
      commitmentHash: commitmentHash,
      txHash: entry.txHash,
      blockHeight: 2948210 + entry.dayIndex,
      timestamp: new Date().toISOString(),
      playerAddress: entry.address,
      attempts: entry.attempts,
      verifiedCount: 12,
      mode: 'daily',
    };

    setSelectedProof(proof);
    setIsProofExplorerOpen(true);
    handleEarnBadge('chain_detective');
  };

  // Handle Wallet Faucet USDC Top Up
  const handleTopUpUsdc = (amount: number) => {
    setProfile((prev) => ({
      ...prev,
      usdcBalance: prev.usdcBalance + amount,
    }));
  };

  // Handle Create Duel Room
  const handleCreateRoom = (room: DuelRoom) => {
    setDuelRooms((prev) => [room, ...prev]);
    setActiveDuelRoom(room);
    setProfile((prev) => ({
      ...prev,
      weeklyStakeCurrent: prev.weeklyStakeCurrent + room.stakeAmount,
      usdcBalance: Math.max(0, prev.usdcBalance - room.stakeAmount),
    }));
  };

  // Handle Duel Settlement
  const handleSettleDuel = (roomId: string, winnerAddress: string, netPayout: number) => {
    setDuelRooms((prev) =>
      prev.map((r) =>
        r.id === roomId
          ? {
              ...r,
              status: 'settled',
              winnerAddress,
              netPayout,
            }
          : r
      )
    );

    if (winnerAddress === profile.address) {
      setProfile((prev) => ({
        ...prev,
        usdcBalance: prev.usdcBalance + netPayout,
        totalDuelsWon: prev.totalDuelsWon + 1,
        totalDuelsPlayed: prev.totalDuelsPlayed + 1,
      }));
      handleEarnBadge('vault_breaker');
    } else {
      setProfile((prev) => ({
        ...prev,
        totalDuelsPlayed: prev.totalDuelsPlayed + 1,
      }));
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFBF8] text-[#2B2A4C] flex flex-col font-sans selection:bg-[#FFB627]/30">
      {/* Top Header */}
      <Header
        profile={profile}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenWallet={() => setIsWalletOpen(true)}
        onOpenProofExplorer={() => {
          if (selectedProof) {
            setIsProofExplorerOpen(true);
          } else {
            handleInspectLeaderboardProof(leaderboard[0]);
          }
        }}
        isMuted={isMuted}
        setIsMuted={setIsMuted}
      />

      {/* Active Tab View Router */}
      <main className="flex-1 pb-20 md:pb-12">
        {activeDuelRoom ? (
          <DuelRoomComponent
            room={activeDuelRoom}
            userAddress={profile.address}
            onBack={() => setActiveDuelRoom(null)}
            onSettle={handleSettleDuel}
            onEarnBadge={handleEarnBadge}
          />
        ) : activeTab === 'home' ? (
          <HomeView
            profile={profile}
            openRooms={duelRooms.filter((r) => r.status === 'open')}
            dailySolved={dailySolved}
            dailyAttempts={dailyAttempts}
            onStartDaily={() => setActiveTab('daily')}
            onGoToDuels={() => setActiveTab('duels')}
            onCreateDuel={() => setIsCreateDuelOpen(true)}
            onGoToBadges={() => setActiveTab('profile')}
            onGoToLeaderboard={() => setActiveTab('leaderboard')}
          />
        ) : activeTab === 'daily' ? (
          <PuzzleView
            mode="daily"
            dayIndex={currentDayIndex}
            solutionWord={dailySolutionWord}
            streakDays={profile.streakDays}
            onBack={() => setActiveTab('home')}
            onSolveComplete={handleDailySolveComplete}
          />
        ) : activeTab === 'practice' ? (
          <PuzzleView
            mode="practice"
            dayIndex={currentDayIndex}
            solutionWord={dailySolutionWord}
            streakDays={profile.streakDays}
            onBack={() => setActiveTab('home')}
            onSolveComplete={() => handleEarnBadge('one_guess')}
          />
        ) : activeTab === 'duels' ? (
          <DuelsView
            rooms={duelRooms}
            userAddress={profile.address}
            onOpenCreateModal={() => setIsCreateDuelOpen(true)}
            onJoinRoom={(room) => setActiveDuelRoom(room)}
          />
        ) : activeTab === 'leaderboard' ? (
          <LeaderboardViewPage
            entries={leaderboard}
            onInspectProof={handleInspectLeaderboardProof}
          />
        ) : activeTab === 'profile' ? (
          <ProfileView
            profile={profile}
            onOpenWallet={() => setIsWalletOpen(true)}
            onUpdateWeeklyLimit={(newLimit) =>
              setProfile((prev) => ({ ...prev, weeklyStakeLimit: newLimit }))
            }
            onSetCoolOff={(hours) =>
              setProfile((prev) => ({
                ...prev,
                coolOffUntil: new Date(Date.now() + hours * 3600000).toISOString(),
              }))
            }
          />
        ) : null}
      </main>

      {/* Modals & Drawers */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={handleCloseOnboarding}
        onStartPractice={handleStartPracticeFromOnboarding}
      />

      <WalletModal
        isOpen={isWalletOpen}
        profile={profile}
        onClose={() => setIsWalletOpen(false)}
        onTopUpUsdc={handleTopUpUsdc}
        onDisconnect={() => {
          setIsWalletOpen(false);
          alert('Disconnected wallet session.');
        }}
      />

      <CreateDuelModal
        isOpen={isCreateDuelOpen}
        userAddress={profile.address}
        username={profile.username}
        onClose={() => setIsCreateDuelOpen(false)}
        onCreateRoom={handleCreateRoom}
      />

      <ProofExplorerModal
        proof={selectedProof}
        isOpen={isProofExplorerOpen}
        onClose={() => setIsProofExplorerOpen(false)}
        onEarnTrustBadge={handleEarnBadge}
      />

      <SolveConfirmationModal
        isOpen={dailySolveModalData.isOpen}
        attempts={dailySolveModalData.attempts}
        word={dailySolveModalData.word}
        dayIndex={dailySolveModalData.dayIndex}
        txHash={dailySolveModalData.txHash}
        onClose={() => setDailySolveModalData((prev) => ({ ...prev, isOpen: false }))}
        onOpenExplorer={() => {
          setDailySolveModalData((prev) => ({ ...prev, isOpen: false }));
          setIsProofExplorerOpen(true);
        }}
        onEarnBadge={handleEarnBadge}
      />

      {/* Tactile Fixed Bottom Navigation Dock for Mobile */}
      <BottomDock activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
