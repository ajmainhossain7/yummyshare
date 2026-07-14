'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChefHat, Mail, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/Button';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success("Thanks for subscribing to our newsletter! 📬");
    setEmail('');
  };

  return (
    <footer className="bg-surface-lowest border-t border-outline-variant/30 text-on-surface">
      {/* Newsletter Section */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 border-b border-outline-variant/30">
        <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-8">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold font-display text-foreground mb-1">
              Never miss a recipe!
            </h3>
            <p className="text-sm text-on-surface-variant max-w-md">
              Subscribe to our newsletter to receive the latest culinary inspirations directly in your inbox.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full pl-9 pr-3 py-2 text-sm bg-background border border-outline-variant/50 rounded-lg outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all"
              />
            </div>
            <Button type="submit" variant="primary" className="gap-1.5 flex-shrink-0">
              <Send className="w-3.5 h-3.5" />
              Subscribe
            </Button>
          </form>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary-container flex items-center justify-center text-white">
                <ChefHat className="w-4 h-4" />
              </div>
              <span className="font-bold font-display text-foreground text-lg">YummyShare</span>
            </Link>
            <p className="text-sm text-on-surface-variant max-w-sm">
              Discover, share, and organize culinary secrets from around the globe. Join our passionate community of home cooks and professional chefs.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold font-display text-foreground mb-4 uppercase tracking-wider">
              Explore
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/explore" className="text-sm text-on-surface-variant hover:text-primary-container transition-colors">
                  All Recipes
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-on-surface-variant hover:text-primary-container transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-on-surface-variant hover:text-primary-container transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold font-display text-foreground mb-4 uppercase tracking-wider">
              Legals
            </h4>
            <ul className="space-y-2.5">
              <li>
                <span className="text-sm text-on-surface-variant hover:text-primary-container cursor-pointer transition-colors">
                  Privacy Policy
                </span>
              </li>
              <li>
                <span className="text-sm text-on-surface-variant hover:text-primary-container cursor-pointer transition-colors">
                  Terms of Service
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-outline-variant/30 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-xs text-on-surface-variant">
            © {new Date().getFullYear()} YummyShare. All rights reserved.
          </span>
          <div className="flex items-center gap-4 text-xs text-on-surface-variant">
            <span>Designed for chefs everywhere 🧡</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
