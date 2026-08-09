import React from 'react';
import Link from 'next/link';
import { Scissors, MapPin, Clock, Phone, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 text-white pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white text-black flex items-center justify-center font-black rounded border-2 border-white">
                <Scissors className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="font-display font-black text-2xl tracking-tighter">
                DOPE CHOP<sup>®</sup>
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Streetwear aesthetic. Precision razors. Raw urban culture. Redefining the modern barbershop experience.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-9 h-9 rounded-full bg-zinc-900 border border-white/20 flex items-center justify-center text-white hover:bg-accent hover:text-black hover:border-accent transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-zinc-900 border border-white/20 flex items-center justify-center text-white hover:bg-accent hover:text-black hover:border-accent transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-zinc-900 border border-white/20 flex items-center justify-center text-white hover:bg-accent hover:text-black hover:border-accent transition-all">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg text-white uppercase tracking-wider mb-4 border-l-2 border-accent pl-3">
              NAVIGATION
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400 font-medium">
              <li><Link href="/" className="hover:text-white transition-colors">Home Page</Link></li>
              <li><Link href="/book" className="hover:text-white transition-colors">Book Barber Appointment</Link></li>
              <li><Link href="/wallet" className="hover:text-white transition-colors">Dope Digital Wallet</Link></li>
              <li><Link href="/feed" className="hover:text-white transition-colors">Streetwear Lookbook</Link></li>
              <li><Link href="/profile" className="hover:text-white transition-colors">Client Dashboard</Link></li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display font-bold text-lg text-white uppercase tracking-wider mb-4 border-l-2 border-accent pl-3">
              SHOP HOURS
            </h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-accent" /> Mon - Fri: 09:00 AM - 08:00 PM</li>
              <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-accent" /> Saturday: 08:00 AM - 09:00 PM</li>
              <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-accent" /> Sunday: 10:00 AM - 06:00 PM</li>
            </ul>
          </div>

          {/* Location & Contact */}
          <div>
            <h4 className="font-display font-bold text-lg text-white uppercase tracking-wider mb-4 border-l-2 border-accent pl-3">
              THE CUT STUDIO
            </h4>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-1" />
                <span>482 Fairfax Avenue, District 7<br />Los Angeles, CA 90036</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-accent" />
                <span>+1 (555) 367-3246</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>© 2026 DOPE CHOP BARBERSHOP INC. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6 font-semibold">
            <a href="#" className="hover:text-white">PRIVACY POLICY</a>
            <a href="#" className="hover:text-white">TERMS OF SERVICE</a>
            <a href="#" className="hover:text-white">SECURITY AUDIT</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
