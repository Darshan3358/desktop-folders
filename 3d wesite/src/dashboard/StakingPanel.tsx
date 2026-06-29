import React, { useEffect, useState } from 'react';
import GlowingCard from '../components/GlowingCard';
import { getStakingState, stakeUsdtMock, compoundRewardsMock } from '../api/staking';
import { getActiveInvestments, purchasePackageMock, INVESTMENT_PACKAGES } from '../api/investment';
import type { ActiveInvestment } from '../api/investment';
import { Percent, RefreshCw, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

const CircularProgress: React.FC<{ percent: number; size?: number; strokeWidth?: number; color?: string; label?: string }> = ({
  percent,
  size = 65,
  strokeWidth = 4.5,
  color = '#ff6a00',
  label = '',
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
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-[10px] font-mono font-bold text-white">{label || `${Math.round(percent)}%`}</span>
      </div>
    </div>
  );
};

export const StakingPanel: React.FC = () => {
  const [staking, setStaking] = useState(getStakingState());
  const [activeInvs, setActiveInvs] = useState<ActiveInvestment[]>(getActiveInvestments());
  const [stakeAmount, setStakeAmount] = useState('');
  const [selectedPkgId, setSelectedPkgId] = useState(INVESTMENT_PACKAGES[0].id);
  const [isProcessing, setIsProcessing] = useState(false);

  // Live yield counter ticker
  const [tickerRewards, setTickerRewards] = useState(staking.rewardsEarned);

  useEffect(() => {
    // APY conversion to yield per millisecond
    const apyFraction = staking.apy / 100;
    const stakedValue = staking.stakedUsdt;
    
    // Yearly yield = stakedValue * apyFraction
    // Milliseconds in a year = 365 * 24 * 60 * 60 * 1000 = 31,536,000,000
    const msInYear = 31536000000;
    const rewardPerMs = (stakedValue * apyFraction) / msInYear;

    const interval = setInterval(() => {
      setTickerRewards((prev) => {
        const next = prev + (rewardPerMs * 100);
        
        // Save periodically to localStorage to persist values
        if (Math.random() > 0.95) {
          const currentState = getStakingState();
          currentState.rewardsEarned = next;
          localStorage.setItem('crypto_mlm_staking_state', JSON.stringify(currentState));
        }

        return next;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [staking.stakedUsdt, staking.apy]);

  const handleStake = async () => {
    const amt = parseFloat(stakeAmount);
    const selectedPkg = INVESTMENT_PACKAGES.find((p) => p.id === selectedPkgId);

    if (isNaN(amt) || amt <= 0 || !selectedPkg) return alert('Invalid parameters');
    if (staking.balanceUsdt < amt) return alert('Insufficient balance in wallet. Use deposit modal.');
    if (amt < selectedPkg.minAmount) return alert(`Minimum stake for ${selectedPkg.name} is $${selectedPkg.minAmount}`);

    setIsProcessing(true);
    try {
      // 1. Purchase Package and add active investment
      await purchasePackageMock(selectedPkgId, amt);

      // 2. Adjust Staking Wallet States
      const updatedStaking = await stakeUsdtMock(amt);
      
      confetti({ particleCount: 80, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 80, angle: 120, spread: 55, origin: { x: 1 } });
      
      setStaking(updatedStaking);
      setTickerRewards(updatedStaking.rewardsEarned);
      setActiveInvs(getActiveInvestments());
      setStakeAmount('');
      alert(`Successfully staked $${amt} USDT into the ${selectedPkg.name} vault!`);
    } catch (e: any) {
      alert(e.message || 'Error occurred while staking');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCompound = async () => {
    if (tickerRewards <= 0) return alert('No active rewards to compound');
    setIsProcessing(true);
    try {
      const updatedStaking = await compoundRewardsMock();
      
      // Update local storage reward record since we compounded
      const currentState = getStakingState();
      currentState.rewardsEarned = 0;
      localStorage.setItem('crypto_mlm_staking_state', JSON.stringify(currentState));

      confetti({ particleCount: 120, spread: 80 });

      setStaking(updatedStaking);
      setTickerRewards(0);
      setStakeAmount('');
      alert('Compound completed successfully! Rewards added to Staked Principal.');
    } catch (e: any) {
      alert(e.message || 'Error compounding rewards');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* View Header */}
      <div className="text-left border-b border-white/5 pb-4">
        <h2 className="font-space text-3xl font-extrabold text-white">Staking Desk</h2>
        <p className="text-sm text-textmuted">Delegate USDT to liquidity market contracts. Monitor active interest yields in real-time.</p>
      </div>

      {/* Yield Ticker & Quick Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Real-time yield counter */}
        <div className="lg:col-span-7">
          <GlowingCard className="p-8 bg-darkcard/50 border border-white/5 text-left h-full flex flex-col justify-between relative overflow-hidden">
            {/* Background glowing rings */}
            <div className="absolute right-0 bottom-0 w-48 h-48 bg-primaryorange/5 rounded-full filter blur-3xl pointer-events-none"></div>

            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-2">
                <Percent size={18} className="text-primaryorange" />
                <span className="text-xs text-textmuted uppercase tracking-widest font-semibold">Active Interest Accumulator</span>
              </div>
              <div className="flex items-center space-x-1.5 bg-primaryorange/20 border border-primaryorange/30 px-3 py-1 rounded-full text-xs text-white">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 pulsing-node"></span>
                <span className="font-mono">{staking.apy}% APY active</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
              <div>
                <h4 className="text-[10px] text-textmuted uppercase tracking-wider block">Real-time Staking Rewards</h4>
                <div className="flex items-baseline space-x-2 mt-2">
                  <span className="font-space text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-primaryorange tracking-wide font-mono">
                    ${tickerRewards.toFixed(5)}
                  </span>
                  <span className="text-xs text-primaryorange font-bold uppercase tracking-wider animate-pulse">USDT</span>
                </div>
              </div>
              <CircularProgress percent={(staking.apy / 50) * 100} label={`${staking.apy}%`} size={60} color="#ff6a00" />
            </div>

            <div className="flex space-x-4 mt-8 border-t border-white/5 pt-6">
              <button
                onClick={handleCompound}
                disabled={isProcessing || tickerRewards <= 0}
                className="flex-1 flex items-center justify-center space-x-2 py-3 border border-primaryorange/30 hover:border-primaryorange text-white hover:bg-primaryorange/5 rounded-full text-xs font-bold transition-all"
              >
                <RefreshCw size={14} className={isProcessing ? 'animate-spin' : ''} />
                <span>Auto-Compound Yields</span>
              </button>
            </div>
          </GlowingCard>
        </div>

        {/* Action Panel: Buy Staking contracts */}
        <div className="lg:col-span-5">
          <GlowingCard className="p-8 bg-darkcard/50 border border-white/5 text-left">
            <h3 className="font-space text-lg font-bold text-white mb-6">Configure Staking Vault</h3>
            
            <div className="space-y-4">
              {/* Package Select */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-textmuted uppercase tracking-wider">Vault Package</label>
                <select
                  value={selectedPkgId}
                  onChange={(e) => setSelectedPkgId(e.target.value)}
                  className="w-full bg-neutral-900 border border-white/10 rounded-2xl px-4 py-3 text-white text-sm focus:outline-none"
                >
                  {INVESTMENT_PACKAGES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} (Min: ${p.minAmount} | ROI: {p.dailyRoi}%)
                    </option>
                  ))}
                </select>
              </div>

              {/* Stake Amount */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-textmuted uppercase tracking-wider">USDT Staking Amount</label>
                <input
                  type="number"
                  placeholder="Min amount matches package limit"
                  value={stakeAmount}
                  onChange={(e) => setStakeAmount(e.target.value)}
                  className="w-full bg-neutral-900 border border-white/10 focus:border-primaryorange/40 rounded-2xl px-4 py-3 text-white font-mono text-sm focus:outline-none"
                />
              </div>

              {/* Staking Action Button */}
              <button
                onClick={handleStake}
                disabled={isProcessing}
                className="w-full mt-4 flex items-center justify-center space-x-2 py-3 bg-gradient-to-r from-primaryorange to-secondaryorange text-white text-sm font-bold rounded-full hover:shadow-[0_4px_15px_rgba(255,106,0,0.3)] transition-all"
              >
                <Zap size={16} />
                <span>{isProcessing ? 'Deploying Staking Contract...' : 'Stake USDT'}</span>
              </button>
            </div>
          </GlowingCard>
        </div>
      </div>

      {/* Active Staked Contracts Table */}
      <GlowingCard className="p-6 bg-darkcard/40 border border-white/5 text-left">
        <h4 className="font-space text-lg font-bold text-white mb-6">Active Staking Contracts</h4>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5 text-textmuted font-mono text-xs">
                <th className="pb-3 font-normal text-left">Contract ID</th>
                <th className="pb-3 font-normal text-left">Package Name</th>
                <th className="pb-3 font-normal text-left">Staked Principal</th>
                <th className="pb-3 font-normal text-left">Daily Return</th>
                <th className="pb-3 font-normal text-left">Timeline Track</th>
                <th className="pb-3 font-normal text-right">Max Cap Expected</th>
                <th className="pb-3 font-normal text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {activeInvs.map((inv) => (
                <tr key={inv.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-4 font-mono text-xs text-neutral-400">{inv.id}</td>
                  <td className="py-4 font-bold text-white">{inv.packageName}</td>
                  <td className="py-4 font-mono text-neutral-300 font-bold">${inv.amount.toLocaleString()}</td>
                  <td className="py-4 font-mono text-emerald-400">{inv.dailyRoi}% / day</td>
                  <td className="py-4 w-48">
                    <div className="flex items-center space-x-2">
                      <div className="flex-grow h-2 bg-neutral-900 border border-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primaryorange to-secondaryorange rounded-full"
                          style={{ width: `${inv.progressPercent}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-textmuted font-mono">{inv.progressPercent}%</span>
                    </div>
                  </td>
                  <td className="py-4 font-mono text-right text-neutral-300">${inv.maxEarnings.toLocaleString()}</td>
                  <td className="py-4 text-right">
                    <span className="text-xs text-emerald-500 font-semibold uppercase tracking-wider border border-emerald-950 px-2 py-0.5 rounded bg-emerald-950/20">
                      {inv.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlowingCard>
    </div>
  );
};

export default StakingPanel;
