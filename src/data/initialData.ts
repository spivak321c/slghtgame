import { Badge, DuelRoom, LeaderboardEntry, PlayerProfile } from '../types';

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'chain_detective',
    title: 'Chain Detective',
    description: 'Verified your first on-chain cryptographic proof.',
    icon: 'Search',
    category: 'trust',
    earned: true,
    earnedAt: '2026-08-01',
    lockedCriteria: 'Verify an on-chain proof in the Explorer drawer.'
  },
  {
    id: 'one_guess',
    title: 'One-Guess Wonder',
    description: 'Solved a puzzle in a single attempt!',
    icon: 'KeyRound',
    category: 'skill',
    earned: true,
    earnedAt: '2026-07-28',
    lockedCriteria: 'Solve any word puzzle on attempt #1.'
  },
  {
    id: 'fair_square',
    title: 'Fair & Square',
    description: 'Completed a 1v1 Commit-Reveal duel honestly.',
    icon: 'ShieldCheck',
    category: 'trust',
    earned: true,
    earnedAt: '2026-08-03',
    lockedCriteria: 'Successfully commit and reveal an answer in a staked duel.'
  },
  {
    id: 'streak_7',
    title: '7-Day Streak',
    description: 'Maintained a 7-day daily puzzle streak.',
    icon: 'Flame',
    category: 'streak',
    earned: true,
    earnedAt: '2026-08-02',
    lockedCriteria: 'Complete daily puzzles 7 days in a row.'
  },
  {
    id: 'auditor',
    title: 'On-Chain Auditor',
    description: 'Inspected 5 different player proof commitments.',
    icon: 'FileCode2',
    category: 'trust',
    earned: false,
    lockedCriteria: 'Verify 5 player proofs on the Leaderboard.'
  },
  {
    id: 'vault_breaker',
    title: 'Vault Breaker',
    description: 'Won your first staked 1v1 USDC duel.',
    icon: 'Lock',
    category: 'duel',
    earned: false,
    lockedCriteria: 'Win 1 staked duel.'
  },
  {
    id: 'speed_demon',
    title: 'Speed Demon',
    description: 'Solved a daily puzzle in under 45 seconds.',
    icon: 'Zap',
    category: 'skill',
    earned: false,
    lockedCriteria: 'Complete a puzzle in under 45 seconds.'
  },
  {
    id: 'streak_30',
    title: '30-Day Master',
    description: 'Maintained a 30-day continuous streak.',
    icon: 'Trophy',
    category: 'streak',
    earned: false,
    lockedCriteria: 'Maintain a 30-day streak.'
  }
];

export const INITIAL_PLAYER_PROFILE: PlayerProfile = {
  address: '7x2m...9kQ2',
  username: 'sol_wordie',
  usdcBalance: 24.50,
  streakDays: 12,
  longestStreak: 19,
  totalDailySolved: 42,
  totalPracticeSolved: 18,
  totalDuelsWon: 3,
  totalDuelsPlayed: 5,
  weeklyStakeCurrent: 7.00,
  weeklyStakeLimit: 25.00,
  coolOffUntil: null,
  badges: INITIAL_BADGES
};

export const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 1,
    username: 'priya_sol',
    address: '4k8P...m1X9',
    attempts: 2,
    timeSeconds: 38,
    txHash: '5K9z7mP2wL8nQ4vR1tY6uX3bJ7cE9fA2dH8sG4kM1pT5',
    dayIndex: 214
  },
  {
    rank: 2,
    username: 'devon_dev',
    address: '9b3M...v8C2',
    attempts: 2,
    timeSeconds: 52,
    txHash: '2H7cE9fA2dH8sG4kM1pT5vL8nQ4vR1tY6uX3bJ5K9z7mP',
    dayIndex: 214
  },
  {
    rank: 3,
    username: 'sam_hacks',
    address: '3v1N...p9Q4',
    attempts: 3,
    timeSeconds: 61,
    txHash: '8sG4kM1pT5vL8nQ4vR1tY6uX3bJ5K9z7mP2wL2H7cE9fA',
    dayIndex: 214
  },
  {
    rank: 4,
    username: 'crypto_kat',
    address: '6t4R...w2L7',
    attempts: 3,
    timeSeconds: 74,
    txHash: '4vR1tY6uX3bJ5K9z7mP2wL2H7cE9fA8sG4kM1pT5vL8nQ',
    dayIndex: 214
  },
  {
    rank: 48,
    username: 'you (sol_wordie)',
    address: '7x2m...9kQ2',
    attempts: 4,
    timeSeconds: 88,
    txHash: '9z7mP2wL2H7cE9fA8sG4kM1pT5vL8nQ4vR1tY6uX3bJ5K',
    dayIndex: 214,
    isCurrentUser: true
  },
  {
    rank: 49,
    username: 'block_master',
    address: '1m9X...t3P8',
    attempts: 4,
    timeSeconds: 95,
    txHash: '7cE9fA8sG4kM1pT5vL8nQ4vR1tY6uX3bJ5K9z7mP2wL2H',
    dayIndex: 214
  },
  {
    rank: 50,
    username: 'word_seeker',
    address: '8j2K...n5M1',
    attempts: 5,
    timeSeconds: 110,
    txHash: '1pT5vL8nQ4vR1tY6uX3bJ5K9z7mP2wL2H7cE9fA8sG4kM',
    dayIndex: 214
  }
];

export const INITIAL_DUEL_ROOMS: DuelRoom[] = [
  {
    id: 'room_maya_01',
    creator: {
      address: '2y4K...p8N3',
      username: 'maya'
    },
    stakeAmount: 2.00,
    createdAt: '4m ago',
    status: 'open',
    wordHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    solutionWord: 'VAULT',
    creatorState: {
      committed: true,
      revealed: false
    },
    opponentState: {
      committed: false,
      revealed: false
    },
    deadlineMs: Date.now() + 521000 // ~8m 41s
  },
  {
    id: 'room_kwesi_02',
    creator: {
      address: '8m1P...q4V9',
      username: 'kwesi'
    },
    stakeAmount: 5.00,
    createdAt: '11m ago',
    status: 'open',
    wordHash: '8f4e2b1a9c3d7e5f0a2b4c6d8e0f1a3b5c7d9e1f3a5b7c9d1e3f5a7b9c1d3e5',
    solutionWord: 'PROOFS',
    creatorState: {
      committed: true,
      revealed: false
    },
    opponentState: {
      committed: false,
      revealed: false
    },
    deadlineMs: Date.now() + 840000
  },
  {
    id: 'room_open_03',
    creator: {
      address: '5n7T...x2R1',
      username: 'sol_racer'
    },
    stakeAmount: 1.00,
    createdAt: 'just now',
    status: 'open',
    wordHash: '3a5b7c9d1e3f5a7b9c1d3e5f8f4e2b1a9c3d7e5f0a2b4c6d8e0f1a3b5c7d9e1',
    solutionWord: 'STAKE',
    creatorState: {
      committed: false,
      revealed: false
    },
    opponentState: {
      committed: false,
      revealed: false
    },
    deadlineMs: Date.now() + 1200000
  }
];

export const RIVALS = [
  { username: 'maya', wins: 3, losses: 2, avatar: '👩‍💻' },
  { username: 'kwesi', wins: 1, losses: 1, avatar: '👨‍🚀' },
  { username: 'sam_hacks', wins: 2, losses: 4, avatar: '🧙‍♂️' }
];
