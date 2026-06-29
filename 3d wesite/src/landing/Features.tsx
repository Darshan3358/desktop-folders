import React from 'react';
import GlowingCard from '../components/GlowingCard';
import { Shield, Zap, TrendingUp, Users, ArrowUpRight, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

interface FeatureItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

export const Features: React.FC = () => {
  const leftFeatures: FeatureItem[] = [
    {
      icon: <DollarSign size={22} className="text-primaryorange" />,
      title: 'USDT Staking Vaults',
      desc: 'Deposit USDT via secure TRC-20 protocol. Immediate staking activation with audited yields.',
    },
    {
      icon: <TrendingUp size={22} className="text-primaryorange" />,
      title: 'Daily APY Accruals',
      desc: 'Earn stable passive rewards automatically distributed to your balance up to 2.5% daily.',
    },
    {
      icon: <Zap size={22} className="text-primaryorange" />,
      title: 'Auto-Compounding',
      desc: 'Re-stake rewards back to active principal with one-click compound features.',
    },
  ];

  const rightFeatures: FeatureItem[] = [
    {
      icon: <Users size={22} className="text-primaryorange" />,
      title: 'Binary Compensation',
      desc: 'Build downline team legs to capture matched volume rewards up to 10% matching.',
    },
    {
      icon: <ArrowUpRight size={22} className="text-primaryorange" />,
      title: 'Referral Incentives',
      desc: 'Earn immediate 8% direct referral commissions across all team node purchases.',
    },
    {
      icon: <Shield size={22} className="text-primaryorange" />,
      title: 'Audited Smart Contracts',
      desc: 'On-chain operations verified by leading security firms to prevent liquidity locks.',
    },
  ];

  return (
    <section id="features" className="py-28 relative bg-[#050505] overflow-hidden">
      {/* Background Volumetric Glows */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-primaryorange/5 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-secondaryorange/5 rounded-full filter blur-[150px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-mono font-bold tracking-widest text-primaryorange uppercase bg-primaryorange/10 px-3.5 py-1.5 rounded-full">
            PROTOCOL INFRASTRUCTURE
          </span>
          <h2 className="font-space text-4xl md:text-5xl font-extrabold text-white mt-5">
            Quantum Nexus Core
          </h2>
          <p className="text-textmuted text-sm md:text-base mt-4">
            A secure Web3 staking network powered by verified smart contracts and team volume matches.
          </p>
        </div>

        {/* 1. Desktop Interactive Circuit Node Tree Layout (Visible on Large Screens) */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-center relative min-h-[600px] w-full">
          
          {/* SVG Animated Circuit Connection Lines */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <svg className="w-full h-full" viewBox="0 0 1200 600" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Left Column Lines */}
              <path d="M 280 110 L 500 110 L 540 300" stroke="rgba(255,122,0,0.15)" strokeWidth="2" />
              <path d="M 280 300 L 500 300" stroke="rgba(255,122,0,0.15)" strokeWidth="2" />
              <path d="M 280 490 L 500 490 L 540 300" stroke="rgba(255,122,0,0.15)" strokeWidth="2" />
              
              {/* Right Column Lines */}
              <path d="M 920 110 L 700 110 L 660 300" stroke="rgba(255,122,0,0.15)" strokeWidth="2" />
              <path d="M 920 300 L 700 300" stroke="rgba(255,122,0,0.15)" strokeWidth="2" />
              <path d="M 920 490 L 700 490 L 660 300" stroke="rgba(255,122,0,0.15)" strokeWidth="2" />

              {/* Glowing animated dashes overlay */}
              <path d="M 280 110 L 500 110 L 540 300" stroke="#ff7a00" strokeWidth="2" strokeDasharray="8, 20" className="circuit-line" />
              <path d="M 280 300 L 500 300" stroke="#ff7a00" strokeWidth="2" strokeDasharray="8, 20" className="circuit-line" />
              <path d="M 280 490 L 500 490 L 540 300" stroke="#ff7a00" strokeWidth="2" strokeDasharray="8, 20" className="circuit-line" />
              <path d="M 920 110 L 700 110 L 660 300" stroke="#ff7a00" strokeWidth="2" strokeDasharray="8, 20" className="circuit-line" />
              <path d="M 920 300 L 700 300" stroke="#ff7a00" strokeWidth="2" strokeDasharray="8, 20" className="circuit-line" />
              <path d="M 920 490 L 700 490 L 660 300" stroke="#ff7a00" strokeWidth="2" strokeDasharray="8, 20" className="circuit-line" />
            </svg>
          </div>

          {/* Left Feature Cards */}
          <div className="col-span-4 flex flex-col space-y-8 z-10">
            {leftFeatures.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
              >
                <GlowingCard className="p-7 flex flex-col space-y-3 bg-[#0B0B0C]/75 border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-primaryorange/10 border border-primaryorange/20 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <h3 className="font-space text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-textmuted text-xs leading-relaxed">{item.desc}</p>
                </GlowingCard>
              </motion.div>
            ))}
          </div>

          {/* Center Pulsing Nexus Core Chip (Gcore inspired) */}
          <div className="col-span-4 flex justify-center items-center z-10">
            <motion.div
              animate={{
                scale: [1, 1.03, 1],
                boxShadow: [
                  '0 0 20px rgba(255,122,0,0.15)',
                  '0 0 45px rgba(255,122,0,0.35)',
                  '0 0 20px rgba(255,122,0,0.15)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="w-48 h-48 rounded-[36px] bg-black/95 border-2 border-primaryorange/60 flex flex-col items-center justify-center p-6 relative"
            >
              {/* Inner glowing core details */}
              <div className="absolute inset-2 rounded-[28px] border border-primaryorange/20 bg-gradient-to-b from-primaryorange/10 to-transparent pointer-events-none" />
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primaryorange to-secondaryorange flex items-center justify-center text-white font-extrabold text-2xl shadow-[0_0_20px_#ff7a00]">
                N
              </div>
              <span className="text-[10px] font-mono font-bold tracking-widest text-primaryorange uppercase mt-4">
                Nexus Core
              </span>
              <span className="text-[9px] font-mono text-textmuted mt-1 uppercase">
                Active Node
              </span>
            </motion.div>
          </div>

          {/* Right Feature Cards */}
          <div className="col-span-4 flex flex-col space-y-8 z-10">
            {rightFeatures.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
              >
                <GlowingCard className="p-7 flex flex-col space-y-3 bg-[#0B0B0C]/75 border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-primaryorange/10 border border-primaryorange/20 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <h3 className="font-space text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-textmuted text-xs leading-relaxed">{item.desc}</p>
                </GlowingCard>
              </motion.div>
            ))}
          </div>

        </div>

        {/* 2. Responsive Fallback Grid Layout (Visible on Mobile & Tablets) */}
        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          {[...leftFeatures, ...rightFeatures].map((item, idx) => (
            <GlowingCard key={idx} className="p-7 flex flex-col space-y-3 bg-[#0B0B0C]/75 border border-white/5">
              <div className="w-10 h-10 rounded-xl bg-primaryorange/10 border border-primaryorange/20 flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="font-space text-lg font-bold text-white">{item.title}</h3>
              <p className="text-textmuted text-xs leading-relaxed">{item.desc}</p>
            </GlowingCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
