import React, { useState } from 'react';
import { User, LogOut, Wallet, Layers, Users, History, Bell, Menu, X, ArrowLeft } from 'lucide-react';
import { getSessionUser, logoutMock } from '../api/auth';

interface DashboardLayoutProps {
  onBackToLanding: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  onBackToLanding,
  activeTab,
  setActiveTab,
  children,
}) => {
  const user = getSessionUser();
  const [notifications, setNotifications] = useState([
    'Daily ROI Payout of $18.00 received.',
    'User MoonTrader registered via your referral.',
    'Binary matching payout of $350.00 confirmed.',
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logoutMock();
    onBackToLanding();
  };

  const navItems = [
    { id: 'wallet', name: 'Wallet Summary', icon: <Wallet size={18} /> },
    { id: 'staking', name: 'Staking Desk', icon: <Layers size={18} /> },
    { id: 'mlm', name: 'MLM Downline', icon: <Users size={18} /> },
    { id: 'transactions', name: 'Transaction Logs', icon: <History size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-darkbg text-white font-sans flex flex-col">
      {/* Top Navbar */}
      <header className="bg-black/60 backdrop-blur-md border-b border-white/5 h-16 sticky top-0 z-40 flex items-center justify-between px-6">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 hover:bg-white/5 rounded-lg text-white"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          {/* Logo click brings back to landing */}
          <button onClick={onBackToLanding} className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primaryorange to-secondaryorange flex items-center justify-center">
              <span className="text-white font-bold font-space text-sm">Ω</span>
            </div>
            <span className="hidden sm:inline font-space font-extrabold tracking-wider text-sm">NEXUS PROTOCOL</span>
          </button>
        </div>

        {/* User Info & Actions */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onBackToLanding}
            className="flex items-center space-x-1.5 text-xs text-textmuted hover:text-white border border-white/10 px-3 py-1.5 rounded-full hover:bg-white/5 transition-colors"
          >
            <ArrowLeft size={12} />
            <span>View Landing</span>
          </button>

          {/* Connected wallet indicator */}
          <div className="hidden md:flex items-center space-x-2 bg-neutral-900 border border-white/5 px-4 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 pulsing-node"></span>
            <span className="text-xs font-mono text-textmuted">
              {user?.walletAddress ? `${user.walletAddress.substring(0, 6)}...${user.walletAddress.substring(38)}` : 'Disconnected'}
            </span>
          </div>

          {/* Notifications bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 hover:bg-white/5 border border-white/10 rounded-full relative text-textmuted hover:text-white transition-colors"
            >
              <Bell size={16} />
              {notifications.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-primaryorange shadow-[0_0_8px_#ff6a00]"></span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 glass-panel border border-white/10 rounded-[20px] shadow-2xl p-4 z-50 text-left">
                <div className="flex justify-between items-center mb-3 pb-2 border-b border-white/5">
                  <span className="text-xs font-bold font-space uppercase tracking-wider">Notifications</span>
                  <button onClick={() => setNotifications([])} className="text-[10px] text-primaryorange hover:underline font-mono">
                    Clear All
                  </button>
                </div>
                <div className="space-y-2.5 max-h-60 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-textmuted text-center py-4">No new updates.</p>
                  ) : (
                    notifications.map((notif, idx) => (
                      <div key={idx} className="text-xs border-b border-white/5 pb-2 last:border-b-0 text-neutral-300">
                        {notif}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile */}
          <div className="flex items-center space-x-2 border-l border-white/10 pl-4">
            <div className="w-8 h-8 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center text-primaryorange">
              <User size={16} />
            </div>
            <div className="hidden xl:flex flex-col text-left">
              <span className="text-xs font-bold text-white leading-none">{user?.username}</span>
              <span className="text-[9px] text-primaryorange font-semibold font-mono mt-0.5">{user?.rank}</span>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 text-textmuted hover:text-red-500 rounded-lg hover:bg-red-500/10 transition-all ml-2"
              title="Logout session"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <div className="flex-grow flex relative">
        {/* Sidebar Nav */}
        <aside
          className={`fixed inset-y-16 left-0 z-30 w-64 bg-black border-r border-white/5 p-4 flex flex-col justify-between transform transition-transform duration-300 lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="space-y-2">
            {navItems.map((item) => {
              const active = item.id === activeTab;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-300 ${
                    active
                      ? 'bg-gradient-to-r from-primaryorange/10 to-transparent border border-primaryorange/30 text-white shadow-lg'
                      : 'text-textmuted hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <span className={active ? 'text-primaryorange' : 'text-textmuted'}>{item.icon}</span>
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>

          {/* Footer system details */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-left">
            <span className="text-[10px] text-textmuted uppercase tracking-wider block">Nexus Smart Contract</span>
            <span className="text-xs text-white font-bold block mt-1">v1.0.4 - VERIFIED</span>
            <a href="#" className="text-[9px] text-primaryorange hover:underline font-mono block mt-0.5">
              0xSmartContractAddr...
            </a>
          </div>
        </aside>

        {/* Content View */}
        <main className="flex-grow lg:pl-64 p-6 min-h-[calc(100vh-64px)] w-full overflow-x-hidden">
          <div className="max-w-7xl mx-auto w-full h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
