'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CATEGORIES, CATEGORY_ICONS } from '@/lib/constants';

export const CategoriesSection: React.FC = () => {
  return (
    <section className="py-20 bg-surface-low border-y border-outline-variant/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-lg mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-foreground font-display mb-3">
            Explore by Category
          </h2>
          <p className="text-sm text-on-surface-variant">
            From quick early morning bites to sophisticated baking desserts, find recipes that fit your current mood.
          </p>
        </div>

        {/* Categories Bento/Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {CATEGORIES.map((cat, index) => {
            const icon = CATEGORY_ICONS[cat] || '🍳';
            return (
              <Link key={cat} href={`/explore?category=${cat}`}>
                <motion.div
                  whileHover={{ scale: 1.03, y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col items-center justify-center p-6 bg-white border border-outline-variant/20 rounded-2xl shadow-sm hover:shadow-md transition-shadow cursor-pointer text-center group"
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-200">
                    {icon}
                  </div>
                  <span className="text-sm font-bold text-foreground font-display group-hover:text-primary-container transition-colors">
                    {cat}
                  </span>
                </motion.div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
};
