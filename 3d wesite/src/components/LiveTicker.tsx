import React, { useEffect, useState } from 'react';

interface CryptoPrice {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
}

const INITIAL_PRICES: CryptoPrice[] = [
  { symbol: 'BTC', name: 'Bitcoin', price: 92450.25, change24h: 2.45 },
  { symbol: 'ETH', name: 'Ethereum', price: 3450.80, change24h: -1.12 },
  { symbol: 'BNB', name: 'BNB', price: 585.60, change24h: 0.84 },
  { symbol: 'SOL', name: 'Solana', price: 142.15, change24h: 5.76 },
  { symbol: 'USDT', name: 'Tether', price: 1.00, change24h: 0.01 },
  { symbol: 'TRX', name: 'TRON', price: 0.124, change24h: 1.28 },
  { symbol: 'MATIC', name: 'Polygon', price: 0.68, change24h: -0.42 },
];

export const LiveTicker: React.FC = () => {
  const [prices, setPrices] = useState<CryptoPrice[]>(INITIAL_PRICES);
  const [flashes, setFlashes] = useState<Record<string, 'up' | 'down' | null>>({});

  useEffect(() => {
    const interval = setInterval(() => {
      setPrices((prev) =>
        prev.map((c) => {
          if (c.symbol === 'USDT') return c; // Tether stays steady
          const percent = (Math.random() - 0.5) * 0.18; // Fluctuation range
          const priceMultiplier = 1 + percent / 100;
          const nextPrice = Number((c.price * priceMultiplier).toFixed(c.price > 100 ? 2 : 3));
          
          const direction = nextPrice > c.price ? 'up' : nextPrice < c.price ? 'down' : null;
          
          if (direction) {
            setFlashes((prevF) => ({ ...prevF, [c.symbol]: direction }));
            setTimeout(() => {
              setFlashes((prevF) => ({ ...prevF, [c.symbol]: null }));
            }, 800);
          }

          return {
            ...c,
            price: nextPrice,
            change24h: Number((c.change24h + (Math.random() - 0.5) * 0.04).toFixed(2)),
          };
        })
      );
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-black/60 border-y border-white/5 py-3 overflow-hidden select-none">
      <div className="flex w-[200%] animate-marquee">
        {/* Double the list for infinite loops */}
        {[...prices, ...prices].map((c, idx) => {
          const flash = flashes[c.symbol];
          return (
            <div key={`${c.symbol}-${idx}`} className="flex items-center space-x-2.5 mx-8 text-sm">
              <span className="font-space font-bold text-white">{c.symbol}</span>
              <span className="text-textmuted text-[10px] uppercase hidden sm:inline">{c.name}</span>
              <span
                className={`font-mono font-bold transition-all duration-300 ${
                  flash === 'up'
                    ? 'text-emerald-400 scale-105'
                    : flash === 'down'
                    ? 'text-red-400 scale-105'
                    : 'text-neutral-200'
                }`}
              >
                ${c.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </span>
              <span
                className={`font-mono text-xs font-semibold ${
                  c.change24h >= 0 ? 'text-emerald-500' : 'text-red-500'
                }`}
              >
                {c.change24h >= 0 ? '+' : ''}
                {c.change24h}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LiveTicker;
