import React from 'react';
import GlowingCard from '../components/GlowingCard';
import { Check, Flame } from 'lucide-react';
import { INVESTMENT_PACKAGES } from '../api/investment';
import type { InvestmentPackage } from '../api/investment';
import { motion } from 'framer-motion';
import Magnetic from '../components/Magnetic';

interface PackagesProps {
  onInvest: (pkg: InvestmentPackage) => void;
}

export const Packages: React.FC<PackagesProps> = ({ onInvest }) => {
  const renderSparkline = (_roi: number, color: string) => {
    const points: string[] = [];
    const width = 120;
    const height = 40;
    const steps = 10;
    
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * width;
      const y = height - (Math.pow(i, 1.8) / Math.pow(steps, 1.8)) * (height - 8) - 4;
      points.push(`${x},${y}`);
    }

    return (
      <svg width={width} height={height} className="overflow-visible">
        <path
          d={`M 0,${height} L ${points.join(' L ')}`}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          className="drop-shadow-[0_2px_8px_rgba(255,106,0,0.4)]"
        />
        <circle
          cx={width}
          cy={height - (height - 8) - 4}
          r="3"
          fill="#ffffff"
          className="animate-ping"
        />
        <circle
          cx={width}
          cy={height - (height - 8) - 4}
          r="2"
          fill={color}
        />
      </svg>
    );
  };

  // Framer Motion Grid timeline configurations
  const gridVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  } as const;

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        damping: 18,
        stiffness: 90,
      },
    },
  } as const;

  return (
    <section id="investments" className="py-24 relative bg-darkbg overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-secondaryorange/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-mono font-bold tracking-widest text-primaryorange uppercase bg-primaryorange/10 px-3.5 py-1.5 rounded-full">
            INVESTMENT TIERS
          </span>
          <h2 className="font-space text-4xl md:text-5xl font-extrabold text-white mt-4">
            Maximize Staking Payouts
          </h2>
          <p className="text-textmuted text-sm md:text-base mt-4">
            Select an active network tier. Connect your ledger wallet to configure daily reward parameters automatically.
          </p>
        </div>

        {/* Staggered Grid reveal on viewport entry */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6 items-stretch"
        >
          {INVESTMENT_PACKAGES.map((pkg) => {
            const isHighlighted = pkg.id === 'elite';
            const expectedEarnings = (pkg.minAmount * pkg.maxEarningsMultiplier).toLocaleString();

            return (
              <motion.div key={pkg.id} variants={cardVariants} className="h-full">
                <GlowingCard
                  className={`flex flex-col justify-between p-8 text-left h-full border ${
                    isHighlighted
                      ? 'border-primaryorange/50 shadow-[0_0_35px_rgba(255,106,0,0.2)] bg-black/90 scale-[1.03] z-10'
                      : 'border-white/5 bg-darkcard/40'
                  }`}
                >
                  <div>
                    {isHighlighted && (
                      <div className="inline-flex items-center space-x-1.5 bg-primaryorange/20 border border-primaryorange/30 rounded-full px-3 py-1 mb-4 text-xs font-semibold text-white">
                        <Flame size={12} className="text-primaryorange" />
                        <span>Most Popular</span>
                      </div>
                    )}

                    <h3 className="font-space text-2xl font-bold text-white mb-1">
                      {pkg.name}
                    </h3>
                    <div className="flex items-baseline mb-6">
                      <span className="text-3xl font-extrabold text-white">${pkg.minAmount}</span>
                      <span className="text-textmuted text-sm ml-1">/ minimum</span>
                    </div>

                    <div className="mb-6 py-2 border-y border-white/5 flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-textmuted uppercase tracking-wider">Compound Curve</span>
                        <span className="text-xs text-white font-medium">{pkg.dailyRoi}% Daily ROI</span>
                      </div>
                      {renderSparkline(pkg.dailyRoi, isHighlighted ? '#ff9500' : '#ff6a00')}
                    </div>

                    <ul className="space-y-4 text-sm mb-8">
                      <li className="flex items-center space-x-2 text-white">
                        <Check size={16} className="text-primaryorange" />
                        <span>Duration: <strong className="text-white font-bold">{pkg.durationDays} Days</strong></span>
                      </li>
                      <li className="flex items-center space-x-2 text-white">
                        <Check size={16} className="text-primaryorange" />
                        <span>Max Cap: <strong className="text-white font-bold">{(pkg.maxEarningsMultiplier * 100)}%</strong></span>
                      </li>
                      <li className="flex items-center space-x-2 text-white">
                        <Check size={16} className="text-primaryorange" />
                        <span>Expected Limit: <strong className="text-white font-bold">${expectedEarnings}</strong></span>
                      </li>
                      <li className="flex items-center space-x-2 text-white">
                        <Check size={16} className="text-primaryorange" />
                        <span>Binary Volume: <strong className="text-white font-bold">+{pkg.bonusPercentage}% Volume</strong></span>
                      </li>
                    </ul>
                  </div>

                  <Magnetic>
                    <button
                      onClick={() => onInvest(pkg)}
                      className={`w-full py-3 px-6 rounded-full text-sm font-bold transition-all duration-300 ${
                        isHighlighted
                          ? 'bg-gradient-to-r from-primaryorange to-secondaryorange text-white shadow-[0_4px_15px_rgba(255,106,0,0.3)]'
                          : 'bg-white/5 border border-white/10 hover:border-primaryorange/30 text-white hover:bg-white/10'
                      }`}
                    >
                      Invest Now
                    </button>
                  </Magnetic>
                </GlowingCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Packages;
