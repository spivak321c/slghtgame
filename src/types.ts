export type GameMode = 'daily' | 'practice' | 'duel';

export type TileStatus = 'empty' | 'taping' | 'correct' | 'present' | 'absent';

export interface LetterFeedback {
  letter: string;
  status: TileStatus;
}

export type CommitRevealStep =
  | 'idle'
  | 'commit_pending'
  | 'commit_confirmed'
  | 'reveal_pending'
  | 'reveal_confirmed'
  | 'reveal_failed'
  | 'deadline_passed';

export interface ProofRecord {
  id: string;
  dayIndex: number;
  word: string;
  salt: string;
  commitmentHash: string;
  txHash: string;
  blockHeight: number;
  timestamp: string;
  playerAddress: string;
  attempts: number;
  verifiedCount: number;
  mode: GameMode;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide icon name
  category: 'skill' | 'trust' | 'duel' | 'streak';
  earned: boolean;
  earnedAt?: string;
  lockedCriteria: string;
}

export interface DuelRoom {
  id: string;
  creator: {
    address: string;
    username: string;
    avatarUrl?: string;
  };
  opponent?: {
    address: string;
    username: string;
    avatarUrl?: string;
  };
  stakeAmount: number; // in USDC
  createdAt: string;
  status: 'open' | 'active' | 'settled' | 'expired';
  wordHash: string;
  solutionWord?: string;
  creatorState: {
    committed: boolean;
    revealed: boolean;
    attempts?: number;
    commitTx?: string;
    revealTx?: string;
    timeMs?: number;
  };
  opponentState: {
    committed: boolean;
    revealed: boolean;
    attempts?: number;
    commitTx?: string;
    revealTx?: string;
    timeMs?: number;
  };
  winnerAddress?: string;
  netPayout?: number; // after 2% fee
  deadlineMs: number;
}

export interface PlayerProfile {
  address: string;
  username: string;
  usdcBalance: number;
  streakDays: number;
  longestStreak: number;
  totalDailySolved: number;
  totalPracticeSolved: number;
  totalDuelsWon: number;
  totalDuelsPlayed: number;
  weeklyStakeCurrent: number;
  weeklyStakeLimit: number;
  coolOffUntil?: string | null;
  badges: Badge[];
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  address: string;
  attempts: number;
  timeSeconds: number;
  txHash: string;
  dayIndex: number;
  isCurrentUser?: boolean;
  verifiedByMe?: boolean;
}
