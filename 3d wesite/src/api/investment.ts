// Mock Investment & Packages API

export interface InvestmentPackage {
  id: string;
  name: string;
  minAmount: number;
  dailyRoi: number;
  durationDays: number;
  bonusPercentage: number;
  maxEarningsMultiplier: number; // e.g. 3 = 300% max earnings cap
}

export interface ActiveInvestment {
  id: string;
  packageName: string;
  amount: number;
  dailyRoi: number;
  startDate: string;
  progressPercent: number;
  earnedUsdt: number;
  maxEarnings: number;
  status: 'active' | 'completed';
}

export const INVESTMENT_PACKAGES: InvestmentPackage[] = [
  {
    id: 'starter',
    name: 'Starter',
    minAmount: 100,
    dailyRoi: 1.2,
    durationDays: 100,
    bonusPercentage: 2,
    maxEarningsMultiplier: 3.0,
  },
  {
    id: 'pro',
    name: 'Pro',
    minAmount: 500,
    dailyRoi: 1.5,
    durationDays: 120,
    bonusPercentage: 5,
    maxEarningsMultiplier: 3.0,
  },
  {
    id: 'elite',
    name: 'Elite',
    minAmount: 1000,
    dailyRoi: 1.8,
    durationDays: 150,
    bonusPercentage: 8,
    maxEarningsMultiplier: 3.5,
  },
  {
    id: 'titan',
    name: 'Titan',
    minAmount: 5000,
    dailyRoi: 2.2,
    durationDays: 180,
    bonusPercentage: 12,
    maxEarningsMultiplier: 4.0,
  },
  {
    id: 'infinity',
    name: 'Infinity',
    minAmount: 10000,
    dailyRoi: 2.5,
    durationDays: 200,
    bonusPercentage: 15,
    maxEarningsMultiplier: 4.5,
  },
];

const STORAGE_KEY = 'crypto_mlm_active_investments';

const DEFAULT_ACTIVE: ActiveInvestment[] = [
  {
    id: 'inv-001',
    packageName: 'Elite',
    amount: 1000,
    dailyRoi: 1.8,
    startDate: '2026-05-10',
    progressPercent: 48,
    earnedUsdt: 864,
    maxEarnings: 3500,
    status: 'active',
  },
  {
    id: 'inv-002',
    packageName: 'Pro',
    amount: 500,
    dailyRoi: 1.5,
    startDate: '2026-06-01',
    progressPercent: 25,
    earnedUsdt: 187.5,
    maxEarnings: 1500,
    status: 'active',
  },
];

export const getActiveInvestments = (): ActiveInvestment[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_ACTIVE));
    return DEFAULT_ACTIVE;
  }
  try {
    return JSON.parse(data);
  } catch {
    return DEFAULT_ACTIVE;
  }
};

export const purchasePackageMock = (packageId: string, amount: number): Promise<ActiveInvestment> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const p = INVESTMENT_PACKAGES.find((x) => x.id === packageId);
      if (!p) return reject(new Error('Package not found'));
      if (amount < p.minAmount) return reject(new Error(`Minimum amount is $${p.minAmount}`));

      const active = getActiveInvestments();
      const newInv: ActiveInvestment = {
        id: `inv-${Math.floor(100 + Math.random() * 900)}`,
        packageName: p.name,
        amount,
        dailyRoi: p.dailyRoi,
        startDate: new Date().toISOString().split('T')[0],
        progressPercent: 0,
        earnedUsdt: 0,
        maxEarnings: amount * p.maxEarningsMultiplier,
        status: 'active',
      };

      active.push(newInv);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(active));
      resolve(newInv);
    }, 1200);
  });
};
