import React, { useEffect, useState } from 'react';
import InteractiveGlobe from '../components/InteractiveGlobe';
import { ArrowRight, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import Magnetic from '../components/Magnetic';

interface HeroProps {
  onStart: () => void;
}

const AnimatedCounter: React.FC<{ value: number; prefix?: string; suffix?: string }> = ({ value, prefix = '', suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = Math.ceil(end / (duration / 30));
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

export const Hero: React.FC<HeroProps> = ({ onStart }) => {
  // Framer Motion staggered animation configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 35, filter: 'blur(8px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        type: 'spring',
        damping: 20,
        stiffness: 90,
      },
    },
  } as const;

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden bg-darkbg">
      {/* Animated Mesh Gradients */}
      <div className="mesh-gradient-container">
        <div className="mesh-blob mesh-blob-orange"></div>
        <div className="mesh-blob mesh-blob-amber"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full z-10">
        
        {/* Left Headline Details */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="lg:col-span-7 flex flex-col space-y-6 text-left"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-primaryorange/10 to-transparent border border-primaryorange/20 rounded-full px-4 py-1.5 w-fit"
          >
            <span className="w-2 h-2 rounded-full bg-primaryorange animate-pulse"></span>
            <span className="text-xs font-mono font-semibold tracking-wider text-primaryorange uppercase">
              USDT Staking & MLM Smart Contract
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-space text-5xl md:text-6xl xl:text-7xl font-extrabold text-white leading-tight tracking-tight"
          >
            Build the Future of <br className="hidden md:inline" />
            <span className="text-orange-gradient">Crypto Wealth</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-textmuted max-w-xl font-normal leading-relaxed"
          >
            Stake USDT with audited smart contracts. Earn high-yield daily rewards. Build robust binary and level networks. Grow compound wealth on a secure, decentralized Web3 ecosystem.
          </motion.p>

          {/* Action buttons embedded in Magnetic springs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4"
          >
            <Magnetic>
              <button
                onClick={onStart}
                className="flex items-center justify-center space-x-2 px-8 py-4 rounded-full bg-gradient-to-r from-primaryorange to-secondaryorange text-white font-bold hover:shadow-[0_0_35px_rgba(255,106,0,0.5)] transition-all duration-300 transform active:scale-95"
              >
                <span>Get Started Now</span>
                <ArrowRight size={18} />
              </button>
            </Magnetic>

            <Magnetic>
              <button
                onClick={() => {
                  const el = document.getElementById('tokenomics');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center justify-center space-x-2 px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:border-white/30 text-white font-semibold transition-all duration-300 hover:bg-white/10"
              >
                <BookOpen size={18} />
                <span>Tokenomics & Whitepaper</span>
              </button>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Right 3D Globe with fade-in scale entrance */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="lg:col-span-5 flex justify-center items-center h-full relative min-h-[400px]"
        >
          <InteractiveGlobe />
        </motion.div>
      </div>

      {/* Counters Grid Bar with slide-up fade-in */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
        className="max-w-7xl mx-auto px-6 w-full mt-16 md:mt-24 z-10"
      >
        <div className="glass-panel py-8 px-6 md:px-12 grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 divide-y lg:divide-y-0 lg:divide-x divide-white/5 glow-shadow-orange">
          <div className="flex flex-col items-center lg:items-start space-y-1">
            <span className="text-textmuted text-[10px] font-semibold uppercase tracking-widest">Total Value Locked</span>
            <h3 className="font-space text-3xl md:text-4xl font-extrabold text-white">
              <AnimatedCounter value={12450000} prefix="$" suffix="+" />
            </h3>
          </div>

          <div className="flex flex-col items-center lg:items-start lg:pl-10 space-y-1 pt-6 lg:pt-0">
            <span className="text-textmuted text-[10px] font-semibold uppercase tracking-widest">Active Investors</span>
            <h3 className="font-space text-3xl md:text-4xl font-extrabold text-white">
              <AnimatedCounter value={142580} suffix="+" />
            </h3>
          </div>

          <div className="flex flex-col items-center lg:items-start lg:pl-10 space-y-1 pt-6 lg:pt-0">
            <span className="text-textmuted text-[10px] font-semibold uppercase tracking-widest">Today's Rewards</span>
            <h3 className="font-space text-3xl md:text-4xl font-extrabold text-primaryorange">
              <AnimatedCounter value={324500} prefix="$" suffix="+" />
            </h3>
          </div>

          <div className="flex flex-col items-center lg:items-start lg:pl-10 space-y-1 pt-6 lg:pt-0">
            <span className="text-textmuted text-[10px] font-semibold uppercase tracking-widest">Countries Supported</span>
            <h3 className="font-space text-3xl md:text-4xl font-extrabold text-white">
              <AnimatedCounter value={120} suffix="+" />
            </h3>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
