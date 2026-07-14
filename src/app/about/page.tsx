'use client';

import React from 'react';
import Image from 'next/image';
import { ChefHat, Heart, Users, Globe, Award, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function AboutPage() {
  const stats = [
    { value: '12,000+', label: 'Recipes Shared' },
    { value: '8,500+', label: 'Active Chefs' },
    { value: '50+', label: 'Countries Represented' },
    { value: '1M+', label: 'Monthly Visitors' },
  ];

  const team = [
    {
      name: 'Ajmain Hossain',
      role: 'Founder & Head Chef',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=80',
      initials: 'AH',
    },
    {
      name: 'Sarah Jenkins',
      role: 'Community Lead',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
      initials: 'SJ',
    },
    {
      name: 'David Vance',
      role: 'Lead Culinary Developer',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&q=80',
      initials: 'DV',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow bg-background">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 bg-surface-low border-b border-outline-variant/30 text-center">
          <div className="max-w-3xl mx-auto px-4 relative z-10 flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary-container/10 flex items-center justify-center mb-2">
              <ChefHat className="w-6 h-6 text-primary-container" />
            </div>
            <h1 className="text-4xl font-extrabold font-display text-foreground leading-tight tracking-tight">
              Our Mission at <span className="text-primary-container">YummyShare</span>
            </h1>
            <p className="text-sm sm:text-base text-on-surface-variant max-w-xl leading-relaxed">
              We believe cooking is a universal language. Our goal is to connect home cooks and professional chefs around the world, providing a beautiful platform to share secrets, discover recipes, and spark culinary joy.
            </p>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center bg-white border border-outline-variant/20 rounded-3xl p-6 shadow-sm">
                <div className="text-3xl font-extrabold text-primary-container font-display mb-1">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 bg-white border-y border-outline-variant/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-outline-variant/20 shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80"
                alt="Cooking session in kitchen"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-6">
              <h2 className="text-3xl font-extrabold text-foreground font-display">
                How It All Started
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                YummyShare was founded in 2026 out of a simple frustration: recipe websites were filled with cluttered pop-ups, lengthy essays, and hard-to-read instructions. We wanted a SaaS-like experience for cooking—where clean layouts, structured information, and community reviews take center stage.
              </p>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Today, YummyShare is proud to host thousands of recipes covering traditional cuisines, healthy fitness bowls, quick breakfast fixes, and intricate baking challenges. Whether you are boiling your first egg or crafting a five-star soufflé, YummyShare is here to guide you.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-lg mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-foreground font-display mb-3">
              Meet Our Culinary Team
            </h2>
            <p className="text-sm text-on-surface-variant">
              The passionate designers, developers, and food lovers building the future of YummyShare.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <div
                key={i}
                className="bg-white border border-outline-variant/20 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow text-center p-6"
              >
                <div className="relative w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 border-2 border-primary-container/20">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-bold text-foreground font-display text-base">
                  {member.name}
                </h3>
                <p className="text-xs text-on-surface-variant font-medium mt-1">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
