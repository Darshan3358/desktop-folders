// Mock MLM & Compensation Network API

export interface MlmNode {
  id: string;
  username: string;
  rank: string;
  stakedAmount: number;
  leftVolume: number;
  rightVolume: number;
  active: boolean;
  position: 'left' | 'right' | 'center';
  children?: MlmNode[];
}

export interface TeamStats {
  totalDirects: number;
  activeDirects: number;
  leftTeamCount: number;
  rightTeamCount: number;
  leftTotalVolume: number;
  rightTotalVolume: number;
  levelVolume: number;
  binaryEarnings: number;
  referralEarnings: number;
  matchingBonus: number;
  globalPoolEarnings: number;
}

const DEFAULT_TEAM_STATS: TeamStats = {
  totalDirects: 18,
  activeDirects: 14,
  leftTeamCount: 142,
  rightTeamCount: 98,
  leftTotalVolume: 245000,
  rightTotalVolume: 189000,
  levelVolume: 434000,
  binaryEarnings: 18900, // 10% on matching weaker leg
  referralEarnings: 6540,
  matchingBonus: 3240,
  globalPoolEarnings: 1200,
};

const DEFAULT_MLM_TREE: MlmNode = {
  id: 'node-root',
  username: 'CryptoInvestor88',
  rank: 'Gold Leader',
  stakedAmount: 5000,
  leftVolume: 245000,
  rightVolume: 189000,
  active: true,
  position: 'center',
  children: [
    {
      id: 'node-l1',
      username: 'ShadowTrader',
      rank: 'Silver Leader',
      stakedAmount: 2500,
      leftVolume: 120000,
      rightVolume: 110000,
      active: true,
      position: 'left',
      children: [
        {
          id: 'node-l1-l',
          username: 'VortexAI',
          rank: 'Bronze Executive',
          stakedAmount: 1000,
          leftVolume: 60000,
          rightVolume: 58000,
          active: true,
          position: 'left',
          children: [
            {
              id: 'node-l1-l-l',
              username: 'BlockMiner99',
              rank: 'Starter',
              stakedAmount: 200,
              leftVolume: 0,
              rightVolume: 0,
              active: true,
              position: 'left',
            },
            {
              id: 'node-l1-l-r',
              username: 'LunaMoon',
              rank: 'Starter',
              stakedAmount: 500,
              leftVolume: 0,
              rightVolume: 0,
              active: false,
              position: 'right',
            }
          ]
        },
        {
          id: 'node-l1-r',
          username: 'SolanaWhale',
          rank: 'Bronze Executive',
          stakedAmount: 1500,
          leftVolume: 50000,
          rightVolume: 48000,
          active: true,
          position: 'right',
        }
      ]
    },
    {
      id: 'node-r1',
      username: 'HyperYield',
      rank: 'Silver Leader',
      stakedAmount: 3000,
      leftVolume: 98000,
      rightVolume: 88000,
      active: true,
      position: 'right',
      children: [
        {
          id: 'node-r1-l',
          username: 'EtherSurfer',
          rank: 'Bronze Executive',
          stakedAmount: 1200,
          leftVolume: 45000,
          rightVolume: 43000,
          active: true,
          position: 'left',
        },
        {
          id: 'node-r1-r',
          username: 'ApexHedge',
          rank: 'Bronze Executive',
          stakedAmount: 2000,
          leftVolume: 51000,
          rightVolume: 35000,
          active: true,
          position: 'right',
          children: [
            {
              id: 'node-r1-r-l',
              username: 'BullRun2026',
              rank: 'Starter',
              stakedAmount: 500,
              leftVolume: 0,
              rightVolume: 0,
              active: true,
              position: 'left',
            },
            {
              id: 'node-r1-r-r',
              username: 'CryptoQueen',
              rank: 'Starter',
              stakedAmount: 1000,
              leftVolume: 0,
              rightVolume: 0,
              active: true,
              position: 'right',
            }
          ]
        }
      ]
    }
  ]
};

export const getMlmTree = (): MlmNode => {
  return DEFAULT_MLM_TREE;
};

export const getTeamStats = (): TeamStats => {
  const data = localStorage.getItem('crypto_mlm_team_stats');
  if (!data) {
    localStorage.setItem('crypto_mlm_team_stats', JSON.stringify(DEFAULT_TEAM_STATS));
    return DEFAULT_TEAM_STATS;
  }
  try {
    return JSON.parse(data);
  } catch {
    return DEFAULT_TEAM_STATS;
  }
};
