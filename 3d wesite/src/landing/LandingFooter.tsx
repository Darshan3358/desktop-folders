import { Send, ShieldCheck } from 'lucide-react';

export const LandingFooter: React.FC = () => {
  const partners = [
    'Binance',
    'Ethereum',
    'Polygon',
    'CoinMarketCap',
    'CoinGecko',
    'WalletConnect',
    'Chainlink',
  ];

  return (
    <footer className="bg-black border-t border-white/5 pt-16 pb-8 relative overflow-hidden">
      {/* Partner Marquee Banner */}
      <div className="w-full border-b border-white/5 pb-12 mb-16 select-none overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-6 text-center text-xs font-mono font-bold tracking-widest text-textmuted uppercase">
          Ecosystem Integrations & Partners
        </div>
        <div className="flex w-[200%] animate-marquee opacity-40 hover:opacity-75 transition-opacity duration-300">
          {[...partners, ...partners].map((part, idx) => (
            <div key={`${part}-${idx}`} className="mx-12 font-space text-lg md:text-xl font-extrabold text-white tracking-widest uppercase">
              {part}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
        {/* Company Description */}
        <div className="md:col-span-5 flex flex-col space-y-4 text-left">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-primaryorange to-secondaryorange flex items-center justify-center">
              <span className="text-lg font-bold font-space text-white">Ω</span>
            </div>
            <span className="font-space font-extrabold text-white tracking-wider text-base">QUANTUM NEXUS</span>
          </div>
          <p className="text-textmuted text-sm leading-relaxed max-w-sm">
            Quantum Nexus integrates secure USDT staking liquidity with multi-tier downstream referral trees. Audited protocols for automated daily wealth dispersion.
          </p>
          <div className="flex space-x-4 pt-2">
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:border-primaryorange/40 flex items-center justify-center text-textmuted hover:text-white transition-colors duration-200" aria-label="Twitter">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:border-primaryorange/40 flex items-center justify-center text-textmuted hover:text-white transition-colors duration-200" aria-label="GitHub">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
              </svg>
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:border-primaryorange/40 flex items-center justify-center text-textmuted hover:text-white transition-colors duration-200" aria-label="LinkedIn">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div className="md:col-span-3 flex flex-col space-y-4 text-left">
          <h4 className="font-space font-bold text-white text-sm uppercase tracking-widest">Navigation</h4>
          <ul className="space-y-2 text-sm text-textmuted">
            <li><a href="#features" className="hover:text-primaryorange transition-colors">Platform Features</a></li>
            <li><a href="#investments" className="hover:text-primaryorange transition-colors">Staking Packages</a></li>
            <li><a href="#ai-engine" className="hover:text-primaryorange transition-colors">AI Arbitrage Core</a></li>
            <li><a href="#tokenomics" className="hover:text-primaryorange transition-colors">Token Distribution</a></li>
          </ul>
        </div>

        {/* Newsletter form */}
        <div className="md:col-span-4 flex flex-col space-y-4 text-left">
          <h4 className="font-space font-bold text-white text-sm uppercase tracking-widest font-bold">Newsletter</h4>
          <p className="text-textmuted text-sm leading-relaxed">
            Subscribe to our weekly ledger summaries and ROI yields announcements.
          </p>
          <form className="relative max-w-sm" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter secure email address"
              className="w-full bg-white/5 border border-white/10 focus:border-primaryorange/40 rounded-full px-5 py-3 pr-12 text-sm text-white focus:outline-none placeholder-neutral-500 font-sans"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1.5 w-9 h-9 rounded-full bg-gradient-to-r from-primaryorange to-secondaryorange flex items-center justify-center text-white shadow-lg"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>

      {/* Copy / Legals */}
      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-textmuted gap-4">
        <div className="flex items-center space-x-1.5">
          <ShieldCheck size={14} className="text-primaryorange" />
          <span>Secured by CertiK Protocol Shield. Certified 2026.</span>
        </div>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Audit Report</a>
        </div>
        <div>
          © {new Date().getFullYear()} Quantum Nexus Protocol. Open Source MIT.
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
