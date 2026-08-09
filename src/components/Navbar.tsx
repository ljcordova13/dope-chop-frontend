'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Scissors, Wallet, Calendar, Newspaper, User as UserIcon, Menu, X, ShieldAlert } from 'lucide-react';
import { api, User } from '@/lib/api';

export default function Navbar() {
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    api.getUser().then(setUser);
    const interval = setInterval(() => {
      api.getUser().then(setUser);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { href: '/', label: 'HOME' },
    { href: '/book', label: 'BOOK CUT', icon: Calendar },
    { href: '/wallet', label: 'DOPE WALLET', icon: Wallet },
    { href: '/feed', label: 'LOOKBOOK', icon: Newspaper },
    { href: '/profile', label: 'MY PROFILE', icon: UserIcon },
  ];

  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* DOPE CHOP Authentic Handwritten Brush Logo Header */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex flex-col items-center leading-none relative">
            <span className="text-[10px] tracking-[0.3em] font-black text-white select-none -mb-1 font-mono">
              |||||
            </span>
            <span className="font-display font-black text-2xl tracking-tighter text-white group-hover:text-accent transition-colors">
              DOPE
            </span>
            <div className="flex items-center gap-1 -mt-1">
              <Scissors className="w-3.5 h-3.5 text-white -rotate-45 stroke-[2.5]" />
              <span className="font-display font-black text-xl tracking-tight text-white group-hover:text-accent transition-colors">
                CHOP<sup>®</sup>
              </span>
            </div>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-display font-bold text-sm tracking-wider uppercase transition-all duration-200 flex items-center gap-2 hover:text-accent relative py-1 ${
                  isActive ? 'text-accent font-black' : 'text-zinc-300'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent animate-pulse" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* User Balance & Admin Portal Shortcut */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/wallet"
            className="flex items-center gap-2.5 bg-zinc-900 border border-white/20 hover:border-accent px-4 py-2 rounded-full transition-all group"
          >
            <div className="w-6 h-6 rounded-full bg-accent/20 text-accent flex items-center justify-center">
              <Wallet className="w-3.5 h-3.5" />
            </div>
            <div className="flex flex-col text-right">
              <span className="text-[9px] text-zinc-400 uppercase font-medium leading-none">Wallet</span>
              <span className="font-display font-bold text-sm text-white group-hover:text-accent transition-colors">
                ${user ? user.walletBalance.toFixed(2) : '185.00'}
              </span>
            </div>
          </Link>

          {/* Quick Admin Portal Link */}
          <a
            href="http://localhost:3001"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-bold bg-zinc-800 hover:bg-white hover:text-black border border-white/20 text-zinc-300 px-3 py-2 rounded uppercase transition-all"
            title="Open Admin & Barber Command Portal"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-accent" />
            Admin App
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-2 hover:text-accent"
        >
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-zinc-950 border-b border-white/10 px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block font-display font-bold text-lg text-white hover:text-accent uppercase tracking-wider"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
            <span className="text-sm font-semibold text-zinc-400">Wallet Balance:</span>
            <span className="font-display font-bold text-accent text-lg">
              ${user ? user.walletBalance.toFixed(2) : '185.00'}
            </span>
          </div>
          <a
            href="http://localhost:3001"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center font-bold text-sm bg-white text-black py-2.5 rounded uppercase"
          >
            Open Admin & Barber Portal
          </a>
        </div>
      )}
    </header>
  );
}
