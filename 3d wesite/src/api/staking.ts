// Mock Staking Service API

export interface StakingState {
  balanceUsdt: number;
  stakedUsdt: number;
  rewardsEarned: number;
  apy: number;
  totalLvlStake: number; // Platform-wide TVL
}

const STORAGE_KEY = 'crypto_mlm_staking_state';

const DEFAULT_STATE: StakingState = {
  balanceUsdt: 2450.75,
  stakedUsdt: 5000.00,
  rewardsEarned: 124.892,
  apy: 18.5, // 18.5% APY
  totalLvlStake: 12450000, // $12.45M TVL
};

export const getStakingState = (): StakingState => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_STATE));
    return DEFAULT_STATE;
  }
  try {
    return JSON.parse(data);
  } catch {
    return DEFAULT_STATE;
  }
};

export const saveStakingState = (state: StakingState): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

export const stakeUsdtMock = (amount: number): Promise<StakingState> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const state = getStakingState();
      if (amount <= 0) return reject(new Error('Invalid amount'));
      if (state.balanceUsdt < amount) return reject(new Error('Insufficient balance'));

      state.balanceUsdt -= amount;
      state.stakedUsdt += amount;
      saveStakingState(state);
      resolve(state);
    }, 1000);
  });
};

export const compoundRewardsMock = (): Promise<StakingState> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const state = getStakingState();
      if (state.rewardsEarned <= 0) return reject(new Error('No rewards available to compound'));

      state.stakedUsdt += state.rewardsEarned;
      state.rewardsEarned = 0;
      saveStakingState(state);
      resolve(state);
    }, 1000);
  });
};

export const withdrawStakingMock = (amount: number): Promise<StakingState> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const state = getStakingState();
      if (amount <= 0 || amount > state.stakedUsdt) return reject(new Error('Invalid amount'));

      state.stakedUsdt -= amount;
      state.balanceUsdt += amount;
      saveStakingState(state);
      resolve(state);
    }, 1200);
  });
};
