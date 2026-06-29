// Mock Transactions Service API

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'roi' | 'referral' | 'binary' | 'stake';
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  date: string;
  txHash: string;
  description: string;
}

const STORAGE_KEY = 'crypto_mlm_transactions';

const DEFAULT_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1001',
    type: 'roi',
    amount: 18.00,
    status: 'completed',
    date: '2026-06-27 12:00:00',
    txHash: '0x3a4b...e8f9',
    description: 'Daily ROI Payout - Elite Package',
  },
  {
    id: 'tx-1002',
    type: 'roi',
    amount: 7.50,
    status: 'completed',
    date: '2026-06-27 12:00:00',
    txHash: '0x1c9d...f0e1',
    description: 'Daily ROI Payout - Pro Package',
  },
  {
    id: 'tx-1003',
    type: 'binary',
    amount: 350.00,
    status: 'completed',
    date: '2026-06-26 18:30:00',
    txHash: '0x7e8f...a2b3',
    description: 'Binary Matching Payout (Left/Right Legs)',
  },
  {
    id: 'tx-1004',
    type: 'deposit',
    amount: 1000.00,
    status: 'completed',
    date: '2026-06-25 09:15:00',
    txHash: '0x5b6c...d7e8',
    description: 'USDT Deposit (TRC-20)',
  },
  {
    id: 'tx-1005',
    type: 'withdrawal',
    amount: 450.00,
    status: 'completed',
    date: '2026-06-24 16:45:00',
    txHash: '0x9d0e...f1a2',
    description: 'Withdrawal to Web3 Wallet Address',
  },
  {
    id: 'tx-1006',
    type: 'referral',
    amount: 80.00,
    status: 'completed',
    date: '2026-06-23 11:20:00',
    txHash: '0x2c3d...e4f5',
    description: 'Direct Referral Commission - user MoonTrader',
  }
];

export const getTransactions = (): Transaction[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_TRANSACTIONS));
    return DEFAULT_TRANSACTIONS;
  }
  try {
    return JSON.parse(data);
  } catch {
    return DEFAULT_TRANSACTIONS;
  }
};

export const addTransactionMock = (type: Transaction['type'], amount: number, description: string): Transaction => {
  const txs = getTransactions();
  const newTx: Transaction = {
    id: `tx-${Math.floor(1000 + Math.random() * 9000)}`,
    type,
    amount,
    status: 'completed',
    date: new Date().toISOString().replace('T', ' ').substring(0, 19),
    txHash: '0x' + Math.random().toString(16).substring(2, 6) + '...' + Math.random().toString(16).substring(2, 6),
    description,
  };
  txs.unshift(newTx);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(txs));
  return newTx;
};
