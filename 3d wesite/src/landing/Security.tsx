import React from 'react';
import GlowingCard from '../components/GlowingCard';
import { ShieldAlert, Key, Lock, CheckSquare, Award } from 'lucide-react';

export const Security: React.FC = () => {
  const securityFeatures = [
    {
      icon: <CheckSquare size={20} className="text-primaryorange" />,
      title: 'Smart Contract Audits',
      desc: 'Double-audited smart contracts by CertiK and Hacken ensure zero backdoors, secure logic, and complete transparency.',
    },
    {
      icon: <Lock size={20} className="text-primaryorange" />,
      title: 'Cold Storage Vaults',
      desc: '95% of active deposit capital is migrated to offline hardware ledger wallets, protected from any server vulnerabilities.',
    },
    {
      icon: <Key size={20} className="text-primaryorange" />,
      title: 'Multi-Signature Governance',
      desc: 'Platform fund releases are governed by a 5-of-7 multi-signature protocol. No single authority can execute withdrawals.',
    },
    {
      icon: <Award size={20} className="text-primaryorange" />,
      title: 'Compliance & AML/KYC',
      desc: 'Robust screening protocols verify downstream users, preventing platform liquidity pollution by illicit actions.',
    },
  ];

  return (
    <section id="security" className="py-24 relative bg-darkbg overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primaryorange/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Animated Glowing Shield representation */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative min-h-[300px]">
            <div className="relative group select-none animate-float">
              {/* Outer glow rings */}
              <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-primaryorange to-secondaryorange opacity-20 blur-xl animate-pulse-slow"></div>
              <div className="absolute -inset-2 rounded-full border border-primaryorange/20 animate-spin [animation-duration:15s] pointer-events-none"></div>

              {/* Core Shield */}
              <div className="w-48 h-48 rounded-full bg-black/80 border border-primaryorange/40 flex flex-col items-center justify-center relative shadow-2xl">
                <ShieldAlert size={64} className="text-primaryorange drop-shadow-[0_0_15px_#ff6a00]" />
                <span className="text-[10px] font-mono tracking-[0.25em] text-white/60 uppercase mt-4">NEXUS SECURE</span>
              </div>
            </div>
            {/* Live nodes mock */}
            <div className="absolute top-12 left-16 w-3 h-3 rounded-full bg-emerald-500 pulsing-node shadow-[0_0_8px_#10b981]"></div>
            <div className="absolute bottom-16 right-16 w-3 h-3 rounded-full bg-emerald-500 pulsing-node shadow-[0_0_8px_#10b981] [animation-delay:0.5s]"></div>
          </div>

          {/* Right Side: Security Details list */}
          <div className="lg:col-span-7 text-left flex flex-col space-y-6">
            <span className="text-xs font-mono font-bold tracking-widest text-primaryorange uppercase bg-primaryorange/10 px-3.5 py-1.5 rounded-full w-fit">
              LEDGER INSURANCE
            </span>
            <h2 className="font-space text-4xl md:text-5xl font-extrabold text-white">
              Institutional-Grade Protection
            </h2>
            <p className="text-textmuted text-sm md:text-base leading-relaxed">
              We prioritize the safety of user deposits above all else. By blending multi-sig governance protocols with offline cold vaults, we enforce complete capital stability.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {securityFeatures.map((feat, idx) => (
                <GlowingCard key={idx} className="p-6 border border-white/5 bg-darkcard/30 flex flex-col space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-primaryorange/10 border border-primaryorange/20 flex items-center justify-center">
                    {feat.icon}
                  </div>
                  <h3 className="font-space text-base font-bold text-white tracking-wide">
                    {feat.title}
                  </h3>
                  <p className="text-textmuted text-xs leading-relaxed">
                    {feat.desc}
                  </p>
                </GlowingCard>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Security;
