'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FAQSection: React.FC = () => {
  const faqs = [
    {
      q: 'How do I submit my own recipe?',
      a: 'Once you sign in, simply click the "Share Recipe" button in the navigation header to access the recipe submission dashboard.',
    },
    {
      q: 'Is YummyShare free to use?',
      a: 'Yes, YummyShare is completely free to use. You can explore, discover, search, filter, and upload recipes at no cost.',
    },
    {
      q: 'Can I delete my uploaded recipes?',
      a: 'Absolutely. You can manage all recipes you have uploaded in your Dashboard and delete them whenever you wish.',
    },
    {
      q: 'Do you verify the recipes listed?',
      a: 'Recipes are community-submitted and reviewed. Users can see difficulty ratings and average prep times to select the best choice.',
    },
    {
      q: 'How can I contact support?',
      a: 'Navigate to our Contact page to send a message. Our team is always happy to receive feedback or solve bugs!',
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-surface-low border-y border-outline-variant/30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-lg mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-foreground font-display mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-on-surface-variant">
            Have questions about sharing or discovering recipes? Find quick answers below.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className="bg-white border border-outline-variant/20 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-bold text-foreground font-display text-sm sm:text-base">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-on-surface-variant transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-primary-container' : ''
                    }`}
                  />
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-5 text-sm text-on-surface-variant border-t border-outline-variant/10 pt-4 leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
