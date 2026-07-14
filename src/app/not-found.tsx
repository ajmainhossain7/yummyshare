'use client';

import React from 'react';
import Link from 'next/link';
import { ChefHat, ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow flex flex-col items-center justify-center text-center px-4 py-20 bg-background">
        <div className="w-20 h-20 rounded-full bg-primary-container/10 flex items-center justify-center mb-6 text-4xl animate-bounce">
          🍳
        </div>
        
        <h1 className="text-6xl font-black font-display text-primary-container mb-2">
          404
        </h1>
        
        <h2 className="text-2xl font-bold text-foreground font-display mb-3">
          Recipe Missing!
        </h2>
        
        <p className="text-sm text-on-surface-variant max-w-sm mb-8 leading-relaxed">
          The page or recipe you are looking for doesn&apos;t exist or has been moved by the author.
        </p>

        <Link href="/explore">
          <Button variant="primary" size="lg" className="gap-2 group">
            Explore Recipes
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </main>

      <Footer />
    </div>
  );
}
