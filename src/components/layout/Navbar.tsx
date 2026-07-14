'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChefHat, Menu, X, LogOut, PlusCircle, LayoutDashboard } from 'lucide-react';
import { useAuth } from '@/store/AuthContext';
import { Button } from '@/components/ui/Button';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Explore Recipes', href: '/explore' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <nav className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-outline-variant/30 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-9 h-9 rounded-xl bg-primary-container flex items-center justify-center text-white">
              <ChefHat className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-foreground font-display tracking-tight">
              YummyShare
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? 'text-primary-container font-semibold'
                    : 'text-on-surface-variant hover:text-foreground'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop User actions */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link href="/add-recipe">
                  <Button variant="outline" size="sm" className="gap-1.5">
                    <PlusCircle className="w-4 h-4" />
                    Share Recipe
                  </Button>
                </Link>
                <Link href="/manage-recipes">
                  <Button variant="ghost" size="sm" className="gap-1.5">
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Button>
                </Link>
                <div className="h-6 w-px bg-outline-variant/30" />
                <span className="text-xs text-on-surface-variant max-w-[100px] truncate">
                  Hi, {user?.name.split(' ')[0]}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="text-error hover:bg-error/5 hover:text-error"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    Sign in
                  </Button>
                </Link>
                <Link href="/register">
                  <Button variant="primary" size="sm">
                    Sign up
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-on-surface-variant hover:text-foreground p-2 rounded-lg hover:bg-surface-low transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-b border-outline-variant/30 bg-background/95 backdrop-blur-md">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-lg text-base font-medium transition-colors ${
                  isActive(item.href)
                    ? 'bg-primary-container/10 text-primary-container font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-low hover:text-foreground'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="pt-4 pb-3 border-t border-outline-variant/30 px-4 space-y-3">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-primary-container/20 flex items-center justify-center text-xs font-bold text-primary-container">
                    {user?.name[0].toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{user?.name}</div>
                    <div className="text-xs text-on-surface-variant">{user?.email}</div>
                  </div>
                </div>
                <Link href="/add-recipe" onClick={() => setIsOpen(false)} className="block w-full">
                  <Button variant="outline" size="md" className="w-full gap-1.5">
                    <PlusCircle className="w-4 h-4" />
                    Share Recipe
                  </Button>
                </Link>
                <Link href="/manage-recipes" onClick={() => setIsOpen(false)} className="block w-full">
                  <Button variant="ghost" size="md" className="w-full gap-1.5">
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => {
                    setIsOpen(false);
                    logout();
                  }}
                  className="w-full text-error border-error/25 hover:bg-error/5 hover:text-error"
                >
                  <LogOut className="w-4 h-4 mr-1.5" />
                  Sign out
                </Button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link href="/login" onClick={() => setIsOpen(false)}>
                  <Button variant="outline" size="md" className="w-full">
                    Sign in
                  </Button>
                </Link>
                <Link href="/register" onClick={() => setIsOpen(false)}>
                  <Button variant="primary" size="md" className="w-full">
                    Sign up
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
