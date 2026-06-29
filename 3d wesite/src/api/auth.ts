// Mock Auth Service API

export interface User {
  username: string;
  email: string;
  walletAddress: string;
  rank: string;
  sponsor: string;
  joinedDate: string;
  isActive: boolean;
}

const STORAGE_KEY = 'crypto_mlm_user';

const DEFAULT_USER: User = {
  username: 'CryptoInvestor88',
  email: 'investor@cryptomlm.io',
  walletAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
  rank: 'Gold Leader',
  sponsor: 'AlphaCryptoMaster',
  joinedDate: '2026-03-12',
  isActive: true,
};

export const getSessionUser = (): User | null => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_USER));
    return DEFAULT_USER;
  }
  try {
    return JSON.parse(data);
  } catch {
    return DEFAULT_USER;
  }
};

export const loginMock = (walletAddress: string): Promise<User> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = getSessionUser() || DEFAULT_USER;
      const updatedUser = { ...user, walletAddress };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
      resolve(updatedUser);
    }, 800);
  });
};

export const registerMock = (username: string, email: string, sponsor: string): Promise<User> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newUser: User = {
        username,
        email,
        walletAddress: '0x' + Math.random().toString(16).substring(2, 42).toUpperCase(),
        rank: 'Starter',
        sponsor: sponsor || 'System',
        joinedDate: new Date().toISOString().split('T')[0],
        isActive: true,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
      resolve(newUser);
    }, 1000);
  });
};

export const logoutMock = (): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      localStorage.removeItem(STORAGE_KEY);
      resolve();
    }, 400);
  });
};
