import React, { useState } from 'react';
import GlowingCard from '../components/GlowingCard';
import { Plus, Minus } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs: FaqItem[] = [
    {
      question: 'How do I start earning Daily ROI rewards?',
      answer: 'To start earning, register an account on the Quantum Nexus portal and select an investment tier. Deposit USDT via TRC-20 or BEP-20 to activate your staking principal. Payouts are computed daily according to your package interest coefficient (up to 2.5% daily).',
    },
    {
      question: 'What are the rules governing the MLM Binary system?',
      answer: 'The MLM structure matches sales volume between your left and right team networks. You earn a 10% Binary Matching Bonus on the volume of your weaker leg. Commissions are calculated and settled every 24 hours directly into your withdrawable wallet balance.',
    },
    {
      question: 'Are there lock periods for active staking packages?',
      answer: 'Yes. Staking packages lock the USDT principal to support active market-making pools. Lock periods range from 100 days (Starter Package) to 200 days (Infinity Package). Daily interest remains fully withdrawable at any time during this period.',
    },
    {
      question: 'What is the minimum deposit and withdrawal limit?',
      answer: 'The minimum investment package is $100 (Starter Package). The minimum withdrawal limit is $10. Withdrawals are processed instantly and verify on-chain via smart contracts within a few minutes.',
    },
    {
      question: 'Can I compound my daily ROI yields?',
      answer: 'Yes! Our Auto-Compounding feature allows you to re-stake your earned ROI directly back into your active staking principal. This increases your active yield base and compounds your return rate.',
    },
  ];

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 relative bg-black">
      {/* Background neon glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-primaryorange/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-primaryorange uppercase bg-primaryorange/10 px-3.5 py-1.5 rounded-full">
            NEXUS KNOWLEDGEBASE
          </span>
          <h2 className="font-space text-4xl md:text-5xl font-extrabold text-white mt-4">
            Frequently Asked Questions
          </h2>
          <p className="text-textmuted text-sm md:text-base mt-4">
            Find answers to common questions about the Quantum Nexus staking rules, networks, and tokens.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;

            return (
              <GlowingCard
                key={idx}
                className={`p-0 border transition-all duration-300 ${
                  isOpen ? 'border-primaryorange/40 bg-black/80 shadow-[0_0_15px_rgba(255,106,0,0.1)]' : 'border-white/5 bg-darkcard/30'
                }`}
              >
                {/* Accordion Trigger */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-space font-bold text-white text-base sm:text-lg pr-4">
                    {faq.question}
                  </span>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </div>
                </button>

                {/* Accordion Content */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-[300px] border-t border-white/5' : 'max-h-0'
                  }`}
                >
                  <p className="px-6 py-5 text-textmuted text-sm leading-relaxed text-left">
                    {faq.answer}
                  </p>
                </div>
              </GlowingCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
