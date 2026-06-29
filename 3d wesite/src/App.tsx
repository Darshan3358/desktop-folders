import { useState } from 'react';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import BackgroundParticles from './components/BackgroundParticles';
import LiveTicker from './components/LiveTicker';
import LandingNavbar from './landing/LandingNavbar';
import Hero from './landing/Hero';
import Features from './landing/Features';
import Packages from './landing/Packages';
import AiTrading from './landing/AiTrading';
import Tokenomics from './landing/Tokenomics';
import Roadmap from './landing/Roadmap';
import Security from './landing/Security';
import FAQ from './landing/FAQ';
import Testimonials from './landing/Testimonials';
import LandingFooter from './landing/LandingFooter';

import DashboardLayout from './dashboard/DashboardLayout';
import WalletSummary from './dashboard/WalletSummary';
import StakingPanel from './dashboard/StakingPanel';
import MLMTree from './dashboard/MLMTree';

import { getSessionUser, loginMock, registerMock } from './api/auth';
import type { InvestmentPackage } from './api/investment';
import { getTransactions } from './api/transaction';
import GlowingCard from './components/GlowingCard';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [inDashboard, setInDashboard] = useState(false);
  const [activeTab, setActiveTab] = useState('wallet');
  
  // Login / Register Modal States
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [usernameInput, setUsernameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [sponsorInput, setSponsorInput] = useState('AlphaCryptoMaster');
  const [isConnectingWallet, setIsConnectingWallet] = useState(false);

  const [user, setUser] = useState(getSessionUser());

  // Handle direct package buy clicks on landing page
  const handleInvestRedirect = (_pkg: InvestmentPackage) => {
    // If not logged in, prompt connect
    if (!user) {
      setShowLoginModal(true);
    } else {
      // Direct route to Staking tab inside dashboard
      setActiveTab('staking');
      setInDashboard(true);
    }
  };

  // Web3 Connect MetaMask Simulator
  const handleWalletConnect = async () => {
    setIsConnectingWallet(true);
    setTimeout(async () => {
      const mockAddr = '0x' + Math.random().toString(16).substring(2, 42).toUpperCase();
      const updatedUser = await loginMock(mockAddr);
      setUser(updatedUser);
      setIsConnectingWallet(false);
      setShowLoginModal(false);
      setInDashboard(true);
    }, 1500);
  };

  // Register Form Submission
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameInput || !emailInput) return alert('Please enter required details');
    
    setIsConnectingWallet(true);
    try {
      const newUser = await registerMock(usernameInput, emailInput, sponsorInput);
      setUser(newUser);
      setShowLoginModal(false);
      setInDashboard(true);
      
      // Reset inputs
      setUsernameInput('');
      setEmailInput('');
    } catch (err) {
      alert('Registration failed');
    } finally {
      setIsConnectingWallet(false);
    }
  };

  if (!isLoaded) {
    return <Preloader onComplete={() => setIsLoaded(true)} />;
  }

  // Render Dashboard Workspace
  if (inDashboard) {
    return (
      <>
        <BackgroundParticles />
        <CustomCursor />
        <DashboardLayout
          onBackToLanding={() => {
            setInDashboard(false);
            setUser(getSessionUser());
          }}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        >
        {activeTab === 'wallet' && (
          <WalletSummary onTriggerTab={(tab) => setActiveTab(tab)} />
        )}
        {activeTab === 'staking' && <StakingPanel />}
        {activeTab === 'mlm' && <MLMTree />}
        {activeTab === 'transactions' && (
          <div className="space-y-6">
            <div className="text-left border-b border-white/5 pb-4">
              <h2 className="font-space text-3xl font-extrabold text-white">Cryptographic Transaction Logs</h2>
              <p className="text-sm text-textmuted">Verifiable ledger records of deposits, withdrawals, and staking rewards.</p>
            </div>
            
            <GlowingCard className="p-6 bg-darkcard/40 border border-white/5 text-left">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/5 text-textmuted font-mono text-xs">
                      <th className="pb-3 font-normal text-left">Tx Hash</th>
                      <th className="pb-3 font-normal text-left">Type</th>
                      <th className="pb-3 font-normal text-left">Date / Timestamp</th>
                      <th className="pb-3 font-normal text-left">Description</th>
                      <th className="pb-3 font-normal text-right">Volume (USDT)</th>
                      <th className="pb-3 font-normal text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {getTransactions().map((tx) => (
                      <tr key={tx.id} className="hover:bg-white/5 transition-colors">
                        <td className="py-4 font-mono text-xs text-primaryorange hover:underline cursor-pointer">{tx.txHash}</td>
                        <td className="py-4">
                          <span
                            className={`text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded border ${
                              tx.type === 'deposit' || tx.type === 'roi'
                                ? 'bg-emerald-950/40 text-emerald-400 border-emerald-900/30'
                                : 'bg-red-950/40 text-red-400 border-red-900/30'
                            }`}
                          >
                            {tx.type}
                          </span>
                        </td>
                        <td className="py-4 text-xs text-textmuted">{tx.date}</td>
                        <td className="py-4 text-neutral-300 font-medium">{tx.description}</td>
                        <td className={`py-4 font-mono font-bold text-right ${tx.type === 'withdrawal' ? 'text-red-400' : 'text-emerald-400'}`}>
                          {tx.type === 'withdrawal' ? '-' : '+'}${tx.amount.toFixed(2)}
                        </td>
                        <td className="py-4 text-right">
                          <span className="text-xs text-emerald-500 font-semibold">✓ {tx.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlowingCard>
          </div>
        )}
      </DashboardLayout>
      </>
    );
  }

  // Render Landing Page
  return (
    <>
      <BackgroundParticles />
      <CustomCursor />
      
      <LandingNavbar
        onLaunchApp={() => {
          if (!user) {
            setShowLoginModal(true);
          } else {
            setInDashboard(true);
          }
        }}
        onOpenLogin={() => {
          setIsRegisterMode(false);
          setShowLoginModal(true);
        }}
      />
      
      <Hero onStart={() => {
        if (!user) {
          setShowLoginModal(true);
        } else {
          setInDashboard(true);
        }
      }} />
      
      <LiveTicker />
      <Features />
      <Packages onInvest={handleInvestRedirect} />
      <AiTrading />
      <Tokenomics />
      <Roadmap />
      <Security />
      <FAQ />
      <Testimonials />
      <LandingFooter />

      {/* Web3 Wallet Connect / Portal Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="w-full max-w-md glass-panel border border-white/10 rounded-[32px] p-8 relative overflow-hidden">
            {/* Close button */}
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:border-white/20 flex items-center justify-center text-white"
            >
              ×
            </button>

            {isRegisterMode ? (
              // REGISTER INTERFACE
              <div className="text-left space-y-5">
                <h3 className="font-space text-2xl font-extrabold text-white">Create Protocol Account</h3>
                <p className="text-xs text-textmuted">Initialize your downline ledger node to receive binary team commission volumes.</p>
                
                <form onSubmit={handleRegisterSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-textmuted uppercase tracking-wider">Username</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. CryptoKing"
                      value={usernameInput}
                      onChange={(e) => setUsernameInput(e.target.value)}
                      className="w-full bg-neutral-900 border border-white/10 focus:border-primaryorange/40 rounded-2xl px-4 py-3 text-white text-sm focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-textmuted uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="king@nexus.io"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="w-full bg-neutral-900 border border-white/10 focus:border-primaryorange/40 rounded-2xl px-4 py-3 text-white text-sm focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-textmuted uppercase tracking-wider">Sponsor Username</label>
                    <input
                      type="text"
                      placeholder="AlphaCryptoMaster"
                      value={sponsorInput}
                      onChange={(e) => setSponsorInput(e.target.value)}
                      className="w-full bg-neutral-900 border border-white/10 focus:border-primaryorange/40 rounded-2xl px-4 py-3 text-white text-sm focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isConnectingWallet}
                    className="w-full py-3.5 bg-gradient-to-r from-primaryorange to-secondaryorange text-white text-sm font-bold rounded-full hover:shadow-[0_4px_15px_rgba(255,106,0,0.3)] transition-all mt-6"
                  >
                    {isConnectingWallet ? 'Writing Node...' : 'Register Ledger Wallet'}
                  </button>
                </form>

                <p className="text-xs text-textmuted text-center pt-2">
                  Already have a network node?{' '}
                  <button onClick={() => setIsRegisterMode(false)} className="text-primaryorange hover:underline font-bold">
                    Login here
                  </button>
                </p>
              </div>
            ) : (
              // LOGIN / WEB3 CONNECT INTERFACE
              <div className="text-left space-y-6">
                <h3 className="font-space text-2xl font-extrabold text-white">Connect Web3 Wallet</h3>
                <p className="text-xs text-textmuted">Synchronize your hardware or browser wallets (MetaMask, Trust Wallet) to authorize staking access.</p>

                <button
                  onClick={handleWalletConnect}
                  disabled={isConnectingWallet}
                  className="w-full py-3.5 bg-gradient-to-r from-primaryorange to-secondaryorange text-white text-sm font-bold rounded-full hover:shadow-[0_4px_20px_rgba(255,106,0,0.3)] hover:scale-101 transition-all flex items-center justify-center space-x-3"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping"></span>
                  <span>{isConnectingWallet ? 'Connecting Web3...' : 'Connect MetaMask'}</span>
                </button>

                <div className="flex items-center justify-center space-x-4 my-2 text-textmuted text-[10px] font-mono uppercase">
                  <div className="h-[1px] bg-white/5 flex-grow" />
                  <span>or email credentials</span>
                  <div className="h-[1px] bg-white/5 flex-grow" />
                </div>

                <button
                  onClick={() => setIsRegisterMode(true)}
                  className="w-full py-3 border border-white/10 hover:border-white/30 hover:bg-white/5 text-white text-xs font-bold rounded-full transition-all text-center block"
                >
                  Create New Downline Account
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default App;
