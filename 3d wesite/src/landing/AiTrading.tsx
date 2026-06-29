import React, { useEffect, useState } from 'react';
import GlowingCard from '../components/GlowingCard';
import { Cpu, Activity } from 'lucide-react';

interface TradeLog {
  time: string;
  pair: string;
  buyOn: string;
  sellOn: string;
  profit: string;
  status: string;
}

const EXCHANGE_POOL = ['Binance', 'Coinbase Pro', 'OKX', 'Kraken', 'KuCoin', 'Bybit'];
const PAIRS_POOL = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'BNB/USDT', 'XRP/USDT', 'TRX/USDT'];

export const AiTrading: React.FC = () => {
  const [logs, setLogs] = useState<TradeLog[]>([]);
  const [riskFactor, setRiskFactor] = useState(1.4);
  const [speed, setSpeed] = useState(120); // ms trade execution
  const [isScanning] = useState(true);

  // Simulate active arbitrage trades
  useEffect(() => {
    if (!isScanning) return;

    const interval = setInterval(() => {
      const pair = PAIRS_POOL[Math.floor(Math.random() * PAIRS_POOL.length)];
      const buyOn = EXCHANGE_POOL[Math.floor(Math.random() * EXCHANGE_POOL.length)];
      let sellOn = EXCHANGE_POOL[Math.floor(Math.random() * EXCHANGE_POOL.length)];
      while (sellOn === buyOn) {
        sellOn = EXCHANGE_POOL[Math.floor(Math.random() * EXCHANGE_POOL.length)];
      }
      
      const profitRate = (0.05 + Math.random() * 0.45).toFixed(3);
      const now = new Date().toLocaleTimeString();

      const newLog: TradeLog = {
        time: now,
        pair,
        buyOn,
        sellOn,
        profit: `+${profitRate}%`,
        status: 'EXECUTED',
      };

      setLogs((prev) => [newLog, ...prev.slice(0, 5)]);
      
      // Slightly fluctuate stats
      setRiskFactor(Number((1.2 + Math.random() * 0.5).toFixed(2)));
      setSpeed(Math.floor(100 + Math.random() * 40));
    }, 2500);

    return () => clearInterval(interval);
  }, [isScanning]);

  return (
    <section id="ai-engine" className="py-24 relative bg-black">
      {/* Background neon blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primaryorange/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Details */}
          <div className="lg:col-span-5 flex flex-col space-y-6 text-left">
            <span className="text-xs font-mono font-bold tracking-widest text-primaryorange uppercase bg-primaryorange/10 px-3.5 py-1.5 rounded-full w-fit">
              ARBITRAGE ALGORITHMS
            </span>
            <h2 className="font-space text-4xl md:text-5xl font-extrabold text-white">
              AI Arbitrage Trading Core
            </h2>
            <p className="text-textmuted text-sm md:text-base leading-relaxed">
              Our automated liquid staking algorithm scans price variances across top exchanges in milliseconds. The protocol locks profit margin gaps instantly, dispersing yields back to active staking contract vaults automatically.
            </p>

            {/* Performance Indicators */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center space-x-3">
                <Cpu className="text-primaryorange" size={24} />
                <div className="flex flex-col text-left">
                  <span className="text-[10px] text-textmuted uppercase tracking-wider">Engine Efficiency</span>
                  <span className="text-white font-bold font-mono text-sm">99.84%</span>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center space-x-3">
                <Activity className="text-primaryorange" size={24} />
                <div className="flex flex-col text-left">
                  <span className="text-[10px] text-textmuted uppercase tracking-wider">Active Scans / Sec</span>
                  <span className="text-white font-bold font-mono text-sm">18,450+</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Live console terminal preview */}
          <div className="lg:col-span-7 w-full">
            <GlowingCard className="p-0 border border-white/10 overflow-hidden bg-black/90 rounded-[24px]">
              {/* Console header */}
              <div className="bg-neutral-900 border-b border-white/5 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
                  <span className="text-xs text-textmuted font-mono ml-2">nexus-ai-engine.bin</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                  <span className="text-xs text-emerald-500 font-mono uppercase tracking-widest font-semibold">
                    Scanning Exchanges
                  </span>
                </div>
              </div>

              {/* Console display */}
              <div className="p-6 font-mono text-xs text-left min-h-[300px] flex flex-col space-y-4">
                {/* Console state parameters */}
                <div className="grid grid-cols-3 gap-2 pb-4 border-b border-white/5 text-textmuted">
                  <div>[SYSTEM]: <span className="text-white font-bold">ONLINE</span></div>
                  <div>[SPEED]: <span className="text-primaryorange font-bold font-mono">{speed}ms</span></div>
                  <div>[RISK INDEX]: <span className="text-white font-bold font-mono">{riskFactor}x</span></div>
                </div>

                {/* Console active log feed */}
                <div className="flex-grow flex flex-col space-y-2">
                  {logs.length === 0 ? (
                    <div className="text-textmuted text-center pt-20 animate-pulse">
                      Booting AI scanner modules...
                    </div>
                  ) : (
                    logs.map((log, idx) => (
                      <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/5 pb-2 text-neutral-300">
                        <div className="flex items-center space-x-2">
                          <span className="text-primaryorange/60">[{log.time}]</span>
                          <span className="text-white font-bold">{log.pair}</span>
                          <span className="text-textmuted text-[10px]">Buy {log.buyOn} → Sell {log.sellOn}</span>
                        </div>
                        <div className="flex items-center space-x-3 mt-1 sm:mt-0">
                          <span className="text-emerald-500 font-bold font-mono">{log.profit}</span>
                          <span className="px-1.5 py-0.5 rounded bg-emerald-950/50 text-emerald-400 text-[10px] border border-emerald-900/30">
                            {log.status}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </GlowingCard>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AiTrading;
