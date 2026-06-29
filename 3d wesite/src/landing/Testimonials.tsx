import React, { useEffect, useState } from 'react';
import GlowingCard from '../components/GlowingCard';
import { Star } from 'lucide-react';

interface Review {
  name: string;
  country: string;
  role: string;
  text: string;
  avatar: string;
  rating: number;
}

export const Testimonials: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const reviews: Review[] = [
    {
      name: 'Marcus K.',
      country: 'Germany',
      role: 'Elite Investor',
      text: 'Quantum Nexus changed my entire view of staking platforms. The smart contracts release ROI daily like clockwork, and compounding with one click is incredibly smooth.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120',
      rating: 5,
    },
    {
      name: 'Elena R.',
      country: 'United Arab Emirates',
      role: 'Titan Team Leader',
      text: 'The binary MLM structure here is the best in the Web3 space. The matching leg commissions are processed instantly. Growing my downstream team here was a breeze.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
      rating: 5,
    },
    {
      name: 'Dave Chen',
      country: 'Singapore',
      role: 'Infinity Club Member',
      text: 'Audited smart contracts give complete peace of mind. I started with a Pro Package and have since upgraded to Infinity. The daily yield output has been outstanding.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120',
      rating: 5,
    },
    {
      name: 'Sofia V.',
      country: 'Brazil',
      role: 'Gold Networker',
      text: 'Outstanding support team, and the user interface feels incredibly premium, comparable to Coinbase and Stripe. The live dashboards are fast and highly detailed.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120',
      rating: 5,
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  return (
    <section className="py-24 relative bg-darkbg overflow-hidden">
      {/* Background neon glow */}
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-primaryorange/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-mono font-bold tracking-widest text-primaryorange uppercase bg-primaryorange/10 px-3.5 py-1.5 rounded-full">
            TRUST FEEDBACK
          </span>
          <h2 className="font-space text-4xl md:text-5xl font-extrabold text-white mt-4">
            Investor Testimonials
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative min-h-[280px] flex items-center justify-center">
          {reviews.map((rev, idx) => {
            const isActive = idx === activeIdx;

            return (
              <div
                key={idx}
                className={`absolute w-full transition-all duration-700 ease-in-out transform ${
                  isActive
                    ? 'opacity-100 translate-x-0 scale-100 pointer-events-auto'
                    : 'opacity-0 translate-x-8 scale-95 pointer-events-none'
                }`}
              >
                <GlowingCard className="p-8 border border-white/5 bg-darkcard/50 max-w-3xl mx-auto flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <img
                      src={rev.avatar}
                      alt={rev.name}
                      className="w-20 h-20 rounded-full border border-primaryorange/30 object-cover shadow-lg"
                    />
                    <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-primaryorange to-secondaryorange opacity-20 blur-xs -z-10"></div>
                  </div>

                  {/* Review Text */}
                  <div className="flex-grow text-center md:text-left flex flex-col space-y-4">
                    {/* Stars */}
                    <div className="flex justify-center md:justify-start space-x-1">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} size={16} className="fill-primaryorange text-primaryorange" />
                      ))}
                    </div>

                    <p className="text-white text-base md:text-lg italic font-normal leading-relaxed">
                      "{rev.text}"
                    </p>

                    <div>
                      <h4 className="font-space font-bold text-white text-base">{rev.name}</h4>
                      <span className="text-xs text-primaryorange font-medium">{rev.role} • {rev.country}</span>
                    </div>
                  </div>
                </GlowingCard>
              </div>
            );
          })}
        </div>

        {/* Indicators */}
        <div className="flex justify-center space-x-2 mt-8">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === activeIdx ? 'w-8 bg-primaryorange' : 'w-2.5 bg-neutral-800'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
