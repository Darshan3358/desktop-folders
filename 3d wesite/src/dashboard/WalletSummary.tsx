import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import GlowingCard from '../components/GlowingCard';
import { getStakingState } from '../api/staking';
import { getTeamStats } from '../api/mlm';
import { getTransactions, addTransactionMock } from '../api/transaction';
import type { Transaction } from '../api/transaction';
import { DollarSign, Award, Users, TrendingUp, ArrowDownLeft, ArrowUpRight, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

const CircularProgress: React.FC<{ percent: number; size?: number; strokeWidth?: number; color?: string }> = ({
  percent,
  size = 50,
  strokeWidth = 4,
  color = '#ff6a00',
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percent / 100) * circumference;
  return (
    <div className="relative flex items-center justify-center flex-shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="#1a1a1a" strokeWidth={strokeWidth} fill="transparent" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <span className="absolute text-[9px] font-mono font-bold text-white">{Math.round(percent)}%</span>
    </div>
  );
};

interface WalletSummaryProps {
  onTriggerTab: (tab: string) => void;
}

export const WalletSummary: React.FC<WalletSummaryProps> = ({ onTriggerTab }) => {
  const [staking, setStaking] = useState(getStakingState());
  const [team, setTeam] = useState(getTeamStats());
  const [txs, setTxs] = useState<Transaction[]>(getTransactions());
  
  const [showDeposit, setShowDeposit] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [amountInput, setAmountInput] = useState('');
  const [withdrawAddress, setWithdrawAddress] = useState('0x71C7656EC7ab88b098defB751B7401B5f6d8976F');
  const [isProcessing, setIsProcessing] = useState(false);
  const [modalSuccessMsg, setModalSuccessMsg] = useState('');

  useEffect(() => {
    setStaking(getStakingState());
    setTeam(getTeamStats());
    setTxs(getTransactions());
  }, [showDeposit, showWithdraw]);

  const handleDeposit = () => {
    const amt = parseFloat(amountInput);
    if (isNaN(amt) || amt <= 0) return alert('Invalid amount');
    setIsProcessing(true);
    setTimeout(() => {
      addTransactionMock('deposit', amt, 'Simulated USDT Deposit');
      const currentState = getStakingState();
      currentState.balanceUsdt += amt;
      localStorage.setItem('crypto_mlm_staking_state', JSON.stringify(currentState));

      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      setModalSuccessMsg(`$${amt.toLocaleString()} USDT deposited successfully!`);
      setIsProcessing(false);
      setAmountInput('');
      
      setTimeout(() => {
        setModalSuccessMsg('');
        setShowDeposit(false);
      }, 2000);
    }, 1200);
  };

  const handleWithdraw = () => {
    const amt = parseFloat(amountInput);
    if (isNaN(amt) || amt <= 0) return alert('Invalid amount');
    const currentState = getStakingState();
    if (currentState.balanceUsdt < amt) return alert('Insufficient balance');

    setIsProcessing(true);
    setTimeout(() => {
      addTransactionMock('withdrawal', amt, `Withdrawal to Web3 Address: ${withdrawAddress.substring(0,6)}...`);
      currentState.balanceUsdt -= amt;
      localStorage.setItem('crypto_mlm_staking_state', JSON.stringify(currentState));

      setModalSuccessMsg(`$${amt.toLocaleString()} USDT withdrawal processed successfully!`);
      setIsProcessing(false);
      setAmountInput('');

      setTimeout(() => {
        setModalSuccessMsg('');
        setShowWithdraw(false);
      }, 2000);
    }, 1500);
  };

  // Staggered timeline configs
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', damping: 20, stiffness: 100 }
    }
  } as const;

  const chartOptions: any = {
    chart: {
      type: 'area',
      background: 'transparent',
      toolbar: { show: false },
      animations: {
        enabled: true,
        easing: 'easeinout',
        speed: 800,
        animateGradually: { enabled: true, delay: 150 },
        dynamicAnimation: { enabled: true, speed: 350 }
      }
    },
    colors: ['#ff6a00', '#ffa726'],
    stroke: { curve: 'smooth', width: 3 },
    grid: { borderColor: '#1f1f1f' },
    xaxis: {
      categories: ['Jun 21', 'Jun 22', 'Jun 23', 'Jun 24', 'Jun 25', 'Jun 26', 'Jun 27'],
      labels: { style: { colors: '#888' } },
    },
    yaxis: {
      labels: { style: { colors: '#888' } },
    },
    legend: { show: true, labels: { colors: '#ffffff' } },
    dataLabels: { enabled: false },
    tooltip: { theme: 'dark' },
  };

  const chartSeries = [
    { name: 'Staking ROI Payouts', data: [15, 25, 25, 45, 60, 68, 85] },
    { name: 'Referral Team Commissions', data: [50, 80, 110, 95, 140, 210, 320] },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8" // Increased spacing between rows
    >
      {/* Top Welcome Panel */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div className="text-left">
          <h2 className="font-space text-3xl font-extrabold text-white tracking-tight">Wallet Overview</h2>
          <p className="text-sm text-textmuted">Manage balances, monitor downline commissions, and configure direct withdrawals.</p>
        </div>

        <div className="flex space-x-3 w-full md:w-auto">
          <button
            onClick={() => {
              setAmountInput('');
              setShowDeposit(true);
            }}
            className="flex-grow md:flex-grow-0 flex items-center justify-center space-x-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-primaryorange to-secondaryorange text-white text-sm font-bold shadow-lg hover:shadow-primaryorange/30 transition-all duration-300 hover:scale-102"
          >
            <ArrowDownLeft size={16} />
            <span>Deposit USDT</span>
          </button>

          <button
            onClick={() => {
              setAmountInput('');
              setShowWithdraw(true);
            }}
            className="flex-grow md:flex-grow-0 flex items-center justify-center space-x-2 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-white/30 text-white text-sm font-bold transition-all duration-300 hover:bg-white/10"
          >
            <ArrowUpRight size={16} />
            <span>Withdraw</span>
          </button>
        </div>
      </div>

      {/* Primary Balance Cards - 4-column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div variants={itemVariants}>
          <GlowingCard className="p-6 bg-darkcard/40 border border-white/5 text-left flex flex-col justify-between min-h-[140px]">
            <div className="flex justify-between items-center text-textmuted text-xs uppercase tracking-widest font-semibold">
              <span>Usdt Balance</span>
              <DollarSign size={16} className="text-primaryorange" />
            </div>
            <div>
              <h3 className="font-space text-3xl font-extrabold text-white mt-4">
                ${staking.balanceUsdt.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </h3>
              <span className="text-[10px] text-emerald-500 font-mono mt-1 block">✓ Available instantly</span>
            </div>
          </GlowingCard>
        </motion.div>

        <motion.div variants={itemVariants}>
          <GlowingCard className="p-6 bg-darkcard/40 border border-white/5 text-left flex flex-col justify-between min-h-[140px]">
            <div className="flex justify-between items-center text-textmuted text-xs uppercase tracking-widest font-semibold">
              <span>Staking Principal</span>
              <TrendingUp size={16} className="text-primaryorange" />
            </div>
            <div>
              <h3 className="font-space text-3xl font-extrabold text-white mt-4">
                ${staking.stakedUsdt.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </h3>
              <button
                onClick={() => onTriggerTab('staking')}
                className="text-[10px] text-primaryorange hover:underline font-mono mt-1 block"
              >
                Configure Staking Stash →
              </button>
            </div>
          </GlowingCard>
        </motion.div>

        <motion.div variants={itemVariants}>
          <GlowingCard className="p-6 bg-darkcard/40 border border-white/5 text-left flex flex-col justify-between min-h-[140px]">
            <div className="flex justify-between items-center text-textmuted text-xs uppercase tracking-widest font-semibold">
              <span>Binary Earnings</span>
              <Award size={16} className="text-primaryorange" />
            </div>
            <div className="flex items-center justify-between mt-3">
              <div>
                <h3 className="font-space text-3xl font-extrabold text-white">
                  ${team.binaryEarnings.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </h3>
                <span className="text-[10px] text-textmuted font-mono mt-1 block">Left Leg: ${(team.leftTotalVolume / 1000).toFixed(0)}k</span>
              </div>
              <CircularProgress percent={(team.rightTotalVolume / team.leftTotalVolume) * 100} size={48} color="#ff6a00" />
            </div>
          </GlowingCard>
        </motion.div>

        <motion.div variants={itemVariants}>
          <GlowingCard className="p-6 bg-darkcard/40 border border-white/5 text-left flex flex-col justify-between min-h-[140px]">
            <div className="flex justify-between items-center text-textmuted text-xs uppercase tracking-widest font-semibold">
              <span>Active Referrals</span>
              <Users size={16} className="text-primaryorange" />
            </div>
            <div className="flex items-center justify-between mt-3">
              <div>
                <h3 className="font-space text-3xl font-extrabold text-white">
                  {team.activeDirects} <span className="text-xs font-normal text-textmuted">/ {team.totalDirects}</span>
                </h3>
                <button
                  onClick={() => onTriggerTab('mlm')}
                  className="text-[10px] text-primaryorange hover:underline font-mono mt-1 block"
                >
                  Explore Downlines →
                </button>
              </div>
              <CircularProgress percent={(team.activeDirects / team.totalDirects) * 100} size={48} color="#ff9500" />
            </div>
          </GlowingCard>
        </motion.div>
      </div>

      {/* Yield Earnings Chart + Leg Volumes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Earnings chart */}
        <motion.div variants={itemVariants} className="lg:col-span-8">
          <GlowingCard className="p-8 bg-darkcard/40 border border-white/5 text-left">
            <h4 className="font-space text-lg font-bold text-white mb-6">Earnings Analytics</h4>
            <div className="w-full">
              <ReactApexChart options={chartOptions} series={chartSeries} type="area" height="280" />
            </div>
          </GlowingCard>
        </motion.div>

        {/* MLM Binary Leg Volumes */}
        <motion.div variants={itemVariants} className="lg:col-span-4 flex flex-col">
          <GlowingCard className="p-8 bg-darkcard/40 border border-white/5 text-left flex flex-col justify-between flex-grow">
            <div>
              <h4 className="font-space text-lg font-bold text-white mb-6">Binary Matching Legs</h4>
              
              {/* Left leg */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-xs text-textmuted">
                  <span>Left Leg Volume</span>
                  <span className="font-bold font-mono text-white">${team.leftTotalVolume.toLocaleString()}</span>
                </div>
                <div className="w-full h-2.5 bg-neutral-900 border border-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primaryorange to-secondaryorange rounded-full shadow-[0_0_8px_#ff6a00]" style={{ width: '82%' }}></div>
                </div>
                <span className="text-[10px] text-textmuted block text-right">{team.leftTeamCount} active accounts</span>
              </div>

              {/* Right leg */}
              <div className="space-y-3">
                <div className="flex justify-between text-xs text-textmuted">
                  <span>Right Leg Volume (Weaker Leg)</span>
                  <span className="font-bold font-mono text-white">${team.rightTotalVolume.toLocaleString()}</span>
                </div>
                <div className="w-full h-2.5 bg-neutral-900 border border-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-secondaryorange to-highlight rounded-full shadow-[0_0_8px_#ff9500]" style={{ width: '65%' }}></div>
                </div>
                <span className="text-[10px] text-textmuted block text-right">{team.rightTeamCount} active accounts</span>
              </div>
            </div>

            <div className="border-t border-white/5 pt-4 mt-6 text-xs text-textmuted leading-relaxed">
              * The next binary matching commission payouts will occur in <strong>14h 25m</strong>.
            </div>
          </GlowingCard>
        </motion.div>
      </div>

      {/* Recent Transactions List */}
      <motion.div variants={itemVariants}>
        <GlowingCard className="p-8 bg-darkcard/40 border border-white/5 text-left">
          <h4 className="font-space text-lg font-bold text-white mb-6">Recent Ledger Logs</h4>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5 text-textmuted font-mono text-xs">
                  <th className="pb-4 font-normal text-left">Transaction ID</th>
                  <th className="pb-4 font-normal text-left">Type</th>
                  <th className="pb-4 font-normal text-left">Date</th>
                  <th className="pb-4 font-normal text-left">Description</th>
                  <th className="pb-4 font-normal text-right">Amount</th>
                  <th className="pb-4 font-normal text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {txs.map((tx) => (
                  <tr key={tx.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 font-mono text-xs text-neutral-400">{tx.id}</td>
                    <td className="py-4">
                      <span
                        className={`text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded border ${
                          tx.type === 'deposit' || tx.type === 'roi'
                            ? 'bg-emerald-950/40 text-emerald-400 border-emerald-900/30'
                            : tx.type === 'withdrawal'
                            ? 'bg-red-950/40 text-red-400 border-red-900/30'
                            : 'bg-primaryorange/10 text-primaryorange border-primaryorange/20'
                        }`}
                      >
                        {tx.type}
                      </span>
                    </td>
                    <td className="py-4 text-xs text-textmuted">{tx.date}</td>
                    <td className="py-4 text-neutral-300 font-medium">{tx.description}</td>
                    <td
                      className={`py-4 font-mono font-bold text-right ${
                        tx.type === 'withdrawal' ? 'text-red-400' : 'text-emerald-400'
                      }`}
                    >
                      {tx.type === 'withdrawal' ? '-' : '+'}${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="py-4 text-right">
                      <span className="text-xs text-emerald-500 font-semibold">✓ {tx.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlowingCard>
      </motion.div>

      {/* Deposit Modal */}
      {showDeposit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="w-full max-w-md glass-panel border border-white/10 rounded-[28px] p-8 relative overflow-hidden">
            <h3 className="font-space text-2xl font-extrabold text-white mb-2 text-left">Simulate USDT Deposit</h3>
            <p className="text-xs text-textmuted text-left mb-6">Enter an amount in USDT (TRC-20 protocol) to simulate a transfer to your active account balance.</p>

            {modalSuccessMsg ? (
              <div className="flex flex-col items-center justify-center py-8 space-y-4">
                <CheckCircle size={48} className="text-emerald-500 animate-bounce" />
                <span className="text-sm font-semibold text-white">{modalSuccessMsg}</span>
              </div>
            ) : (
              <div className="space-y-4 text-left">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-textmuted uppercase tracking-wider">USDT Amount</label>
                  <input
                    type="number"
                    placeholder="Enter deposit amount"
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    className="w-full bg-neutral-900 border border-white/10 focus:border-primaryorange/40 rounded-2xl px-4 py-3 text-white font-mono text-sm focus:outline-none"
                  />
                </div>

                <div className="bg-neutral-900 p-4 border border-white/5 rounded-2xl flex flex-col space-y-2 text-xs font-mono text-neutral-400">
                  <div className="flex justify-between">
                    <span>Protocol Network</span>
                    <span className="text-white font-bold">TRON (TRC-20)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Gas Surcharge</span>
                    <span className="text-emerald-500">0.00 USDT (Waived)</span>
                  </div>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => setShowDeposit(false)}
                    className="flex-1 py-3 border border-white/10 rounded-full text-xs font-bold text-white hover:bg-white/5 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDeposit}
                    disabled={isProcessing}
                    className="flex-1 py-3 bg-gradient-to-r from-primaryorange to-secondaryorange text-white text-xs font-bold rounded-full hover:shadow-[0_4px_15px_rgba(255,106,0,0.3)] transition-all"
                  >
                    {isProcessing ? 'Confirming Tx...' : 'Complete Deposit'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Withdraw Modal */}
      {showWithdraw && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="w-full max-w-md glass-panel border border-white/10 rounded-[28px] p-8 relative overflow-hidden">
            <h3 className="font-space text-2xl font-extrabold text-white mb-2 text-left">USDT Withdrawal</h3>
            <p className="text-xs text-textmuted text-left mb-6">Withdraw your available balance directly to any secure ERC-20 / TRC-20 Web3 Wallet.</p>

            {modalSuccessMsg ? (
              <div className="flex flex-col items-center justify-center py-8 space-y-4">
                <CheckCircle size={48} className="text-emerald-500 animate-bounce" />
                <span className="text-sm font-semibold text-white">{modalSuccessMsg}</span>
              </div>
            ) : (
              <div className="space-y-4 text-left">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-textmuted uppercase tracking-wider">USDT Address Destination</label>
                  <input
                    type="text"
                    value={withdrawAddress}
                    onChange={(e) => setWithdrawAddress(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 focus:border-primaryorange/40 rounded-2xl px-4 py-3 text-white font-mono text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-textmuted uppercase tracking-wider">Withdrawal Amount</label>
                  <input
                    type="number"
                    placeholder={`Max: $${staking.balanceUsdt.toFixed(2)}`}
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 focus:border-primaryorange/40 rounded-2xl px-4 py-3 text-white font-mono text-sm focus:outline-none"
                  />
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => setShowWithdraw(false)}
                    className="flex-1 py-3 border border-white/10 rounded-full text-xs font-bold text-white hover:bg-white/5 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleWithdraw}
                    disabled={isProcessing}
                    className="flex-1 py-3 bg-gradient-to-r from-primaryorange to-secondaryorange text-white text-xs font-bold rounded-full hover:shadow-[0_4px_15px_rgba(255,106,0,0.3)] transition-all"
                  >
                    {isProcessing ? 'Processing...' : 'Request Cashout'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default WalletSummary;
