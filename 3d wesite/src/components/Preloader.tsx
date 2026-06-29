import React, { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [percent, setPercent] = useState(0);
  const [status, setStatus] = useState('Initializing network...');

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((prev) => {
        const next = prev + Math.floor(Math.random() * 8) + 1;
        if (next >= 100) {
          clearInterval(interval);
          setStatus('Secured Ledger Online.');
          setTimeout(() => {
            onComplete();
          }, 600);
          return 100;
        }

        // Update status text based on percent
        if (next < 25) {
          setStatus('Establishing secure Web3 handshakes...');
        } else if (next < 50) {
          setStatus('Verifying USDT staking smart contracts...');
        } else if (next < 75) {
          setStatus('Connecting global investment nodes...');
        } else if (next < 95) {
          setStatus('Syncing MLM level commissions...');
        } else {
          setStatus('Finalizing cryptographic environment...');
        }

        return next;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-darkbg z-[99999] flex flex-col items-center justify-center font-sans overflow-hidden">
      {/* Background glowing gradients */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-primaryorange/10 rounded-full filter blur-[100px] animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondaryorange/10 rounded-full filter blur-[150px] animate-pulse-slow delay-1000"></div>

      <div className="z-10 w-full max-w-md px-6 text-center">
        {/* Animated 3D-like Logo */}
        <div className="relative mb-8 inline-block animate-float">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-tr from-primaryorange to-secondaryorange flex items-center justify-center shadow-lg shadow-primaryorange/30">
            {/* Inner token design */}
            <div className="w-12 h-12 rounded-xl bg-darkbg flex items-center justify-center border border-white/10">
              <span className="text-2xl font-bold font-space text-white select-none">Ω</span>
            </div>
          </div>
          <div className="absolute -inset-2 bg-gradient-to-tr from-primaryorange to-secondaryorange rounded-3xl blur opacity-30 -z-10"></div>
        </div>

        {/* Text Details */}
        <h1 className="font-space text-2xl font-extrabold tracking-wide text-white mb-2 uppercase">
          Quantum Nexus
        </h1>
        <p className="text-xs tracking-[0.2em] uppercase text-primaryorange font-semibold mb-8">
          Wealth Protocol
        </p>

        {/* Progress Bar Container */}
        <div className="relative w-full h-[6px] bg-neutral-900 rounded-full overflow-hidden border border-white/5 mb-4">
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-primaryorange to-secondaryorange rounded-full transition-all duration-100 ease-out shadow-[0_0_12px_#ff6a00]"
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* Counter & Status */}
        <div className="flex justify-between items-center text-xs px-1 text-textmuted">
          <span className="font-mono transition-all duration-300 tracking-wider">
            {status}
          </span>
          <span className="font-mono font-bold text-white tracking-widest text-sm">
            {percent}%
          </span>
        </div>
      </div>

      {/* Futuristic frame details */}
      <div className="absolute inset-10 border border-white/5 pointer-events-none rounded-3xl">
        <div className="absolute top-0 left-10 w-20 h-[1px] bg-primaryorange/30"></div>
        <div className="absolute bottom-0 right-10 w-20 h-[1px] bg-secondaryorange/30"></div>
        <div className="absolute left-0 top-10 h-20 w-[1px] bg-primaryorange/30"></div>
        <div className="absolute right-0 bottom-10 h-20 w-[1px] bg-secondaryorange/30"></div>
      </div>
    </div>
  );
};

export default Preloader;
