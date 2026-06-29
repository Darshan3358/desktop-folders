import React from 'react';
import GlowingCard from '../components/GlowingCard';

interface RoadmapMilestone {
  quarter: string;
  title: string;
  desc: string;
  status: 'completed' | 'active' | 'upcoming';
  points: string[];
}

export const Roadmap: React.FC = () => {
  const milestones: RoadmapMilestone[] = [
    {
      quarter: 'Q1 2026',
      title: 'Platform Handshake & Audits',
      desc: 'Initialization of core protocol architecture and complete smart contract safety audits.',
      status: 'completed',
      points: ['USDT Liquidity Lock', 'Solidity Audits', 'Beta launch of Staking Vaults', 'KYC & AML integration'],
    },
    {
      quarter: 'Q2 2026',
      title: 'Token Generation & DEX List',
      desc: 'Token generation event (TGE) for QNX utility tokens and listings on Uniswap and PancakeSwap.',
      status: 'active',
      points: ['Public Liquidity Lock', 'CMC & CoinGecko listings', 'Binary commission distributions', 'Community DAO voting'],
    },
    {
      quarter: 'Q3 2026',
      title: 'Mobile Portals & Web3 Connect',
      desc: 'Release of native iOS and Android DApp browser wallets featuring face-ID secure staking portals.',
      status: 'upcoming',
      points: ['App Store Sandbox launch', 'Trust Wallet integration', 'Push notifications for rewards', 'Instant QR staking'],
    },
    {
      quarter: 'Q4 2026',
      title: 'Arbitrage Layer 2 Network',
      desc: 'Deployment of low-gas off-chain transaction channels to facilitate instantaneous binary payouts.',
      status: 'upcoming',
      points: ['Optimistic rollup bridging', 'Zero-knowledge reward proofs', 'Cross-chain staking triggers', 'Global representative pools'],
    },
  ];

  return (
    <section id="roadmap" className="py-24 relative bg-black">
      {/* Background gradients */}
      <div className="absolute top-1/2 right-10 w-[300px] h-[300px] bg-primaryorange/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-mono font-bold tracking-widest text-primaryorange uppercase bg-primaryorange/10 px-3.5 py-1.5 rounded-full">
            MILESTONES TRACKER
          </span>
          <h2 className="font-space text-4xl md:text-5xl font-extrabold text-white mt-4">
            Ecosystem Roadmap
          </h2>
          <p className="text-textmuted text-sm md:text-base mt-4">
            Follow our chronological progress as we bridge high-yield staking vaults with globally integrated MLM network channels.
          </p>
        </div>

        {/* Timeline Path */}
        <div className="relative border-l-2 border-white/5 pl-6 md:pl-10 space-y-12 max-w-4xl mx-auto text-left">
          {milestones.map((item, idx) => {
            const isCompleted = item.status === 'completed';
            const isActive = item.status === 'active';

            return (
              <div key={idx} className="relative group">
                {/* Connector Dot */}
                <div
                  className={`absolute -left-[31px] md:-left-[47px] top-1.5 w-6 h-6 rounded-full border-4 ${
                    isCompleted
                      ? 'bg-primaryorange border-neutral-950 shadow-[0_0_12px_#ff6a00]'
                      : isActive
                      ? 'bg-neutral-950 border-primaryorange animate-pulse shadow-[0_0_15px_#ff6a00]'
                      : 'bg-neutral-900 border-neutral-800'
                  }`}
                />

                <GlowingCard className="p-8 border border-white/5 bg-darkcard/30">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                    <span
                      className={`text-xs font-mono font-extrabold tracking-widest uppercase px-3 py-1 rounded-full w-fit ${
                        isCompleted
                          ? 'bg-primaryorange/10 text-primaryorange'
                          : isActive
                          ? 'bg-yellow-500/10 text-yellow-500'
                          : 'bg-neutral-900 text-textmuted'
                      }`}
                    >
                      {item.quarter} - {item.status.toUpperCase()}
                    </span>
                    <h3 className="font-space text-xl font-bold text-white group-hover:text-primaryorange transition-colors">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-textmuted text-sm leading-relaxed mb-6">
                    {item.desc}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-white/5 pt-5">
                    {item.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-center space-x-2 text-xs text-neutral-300">
                        <span className={`w-1.5 h-1.5 rounded-full ${isCompleted ? 'bg-primaryorange' : 'bg-neutral-600'}`} />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </GlowingCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
