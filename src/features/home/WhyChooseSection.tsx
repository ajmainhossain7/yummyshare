'use client';

import React from 'react';
import { ChefHat, Compass, Users, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export const WhyChooseSection: React.FC = () => {
  const cards = [
    {
      icon: <Compass className="w-6 h-6 text-primary-container" />,
      title: 'Global Inspirations',
      desc: 'Discover unique dishes and traditional family secrets submitted by chefs from over 50 countries.',
    },
    {
      icon: <ChefHat className="w-6 h-6 text-secondary" />,
      title: 'Step-by-Step Guides',
      desc: 'Cook with absolute confidence using detailed lists of ingredients and clear numbered guides.',
    },
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: 'Community Driven',
      desc: 'Engage with fellow cooking enthusiasts, share reviews, save favorite menus, and grow your network.',
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-lg mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-foreground font-display mb-3">
            Why Choose YummyShare?
          </h2>
          <p className="text-sm text-on-surface-variant">
            We are dedicated to building a simple, clean, and beautiful hub where cooking is an art form shared by everyone.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex flex-col p-8 bg-white border border-outline-variant/30 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-xl bg-surface-low flex items-center justify-center mb-6">
                {card.icon}
              </div>
              <h3 className="text-lg font-bold text-foreground font-display mb-3">
                {card.title}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
