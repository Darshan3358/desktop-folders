import React, { useEffect, useState } from 'react';
import { User } from 'lucide-react';

interface NavbarProps {
  onLaunchApp: () => void;
  onOpenLogin: () => void;
}

export const LandingNavbar: React.FC<NavbarProps> = ({ onLaunchApp, onOpenLogin }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/60 backdrop-blur-md border-b border-white/5 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primaryorange to-secondaryorange flex items-center justify-center shadow-lg shadow-primaryorange/20">
            <span className="text-xl font-bold font-space text-white">Ω</span>
          </div>
          <div className="hidden sm:block">
            <span className="font-space font-extrabold text-white text-lg tracking-wider uppercase">QUANTUM</span>
            <span className="text-xs block text-primaryorange tracking-widest font-mono -mt-1">NEXUS</span>
          </div>
        </div>

        {/* Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {['Features', 'Investments', 'AI-Engine', 'Tokenomics', 'Roadmap', 'FAQ'].map((link) => (
            <button
              key={link}
              onClick={() => scrollToSection(link.toLowerCase())}
              className="text-sm font-medium text-textmuted hover:text-white transition-colors duration-200 font-sans"
            >
              {link}
            </button>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onOpenLogin}
            className="hidden sm:flex items-center space-x-2 text-sm text-white hover:text-primaryorange transition-colors duration-200 font-sans px-4 py-2 border border-white/10 rounded-full hover:border-primaryorange/30 bg-white/5"
          >
            <User size={16} />
            <span>Portal Login</span>
          </button>

          <button
            onClick={onLaunchApp}
            className="relative px-6 py-2.5 rounded-full bg-gradient-to-r from-primaryorange to-secondaryorange text-white font-semibold text-sm shadow-[0_4px_20px_rgba(255,106,0,0.3)] hover:shadow-[0_4px_30px_rgba(255,106,0,0.5)] transition-all duration-300 ease-out hover:scale-105"
          >
            <span>Launch App</span>
            <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-primaryorange to-secondaryorange opacity-30 blur-sm -z-10 animate-pulse-slow"></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default LandingNavbar;
