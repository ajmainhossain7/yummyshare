'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, ChefHat, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32 hero-gradient bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Hero Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-1.5 self-start bg-primary-container/10 border border-primary-container/20 px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-4 h-4 text-primary-container animate-pulse" />
              <span className="text-xs font-semibold text-primary-container tracking-wide uppercase font-display">
                Share the Love of Cooking
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-display text-foreground leading-tight tracking-tight">
              Discover & Share<br />
              <span className="text-primary-container">Culinary Wonders</span>
            </h1>

            {/* Paragraph Subtext */}
            <p className="text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
              Explore thousands of delicious, user-submitted recipes. Pin your favorites, get step-by-step guidance, and share your own masterpieces with our community.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              <Link href="/explore">
                <Button variant="primary" size="lg" className="w-full sm:w-auto gap-2 group">
                  Explore Recipes
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/add-recipe">
                <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2">
                  <BookOpen className="w-5 h-5" />
                  Submit a Recipe
                </Button>
              </Link>
            </div>

            {/* Floating features info */}
            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-outline-variant/30">
              {[
                { count: '12K+', label: 'Secret Recipes' },
                { count: '8K+', label: 'Active Chefs' },
                { count: '45+', label: 'Global Cuisines' },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-xl sm:text-2xl font-extrabold text-foreground font-display">
                    {stat.count}
                  </span>
                  <span className="text-xs text-on-surface-variant">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex justify-center items-center"
          >
            {/* Visual background blob */}
            <div className="absolute w-[80%] h-[80%] rounded-full bg-primary-container/10 filter blur-3xl" />
            
            {/* Main Featured Food Image */}
            <div className="relative w-full aspect-square max-w-[480px] rounded-3xl overflow-hidden border border-outline-variant/30 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80"
                alt="Beautiful fresh culinary spread"
                fill
                priority
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              
              {/* Floating review/rating card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 border border-outline-variant/30 shadow-lg flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white text-lg">
                  🍳
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground font-display">
                    Recipe of the Day
                  </h4>
                  <p className="text-xs text-on-surface-variant">
                    Healthy Mediterranean Salad Bowl
                  </p>
                </div>
                <div className="ml-auto bg-primary-container/10 text-primary-container px-2.5 py-1 rounded-lg text-xs font-bold">
                  ⭐ 4.9
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
