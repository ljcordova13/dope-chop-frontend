'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { api, User, Booking } from '@/lib/api';
import { User as UserIcon, Calendar, Wallet, Scissors, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    api.getUser().then(setUser);
    api.getBookings().then(setBookings);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Title Header */}
      <div className="border-b border-white/10 pb-6 space-y-2">
        <span className="text-accent font-display text-xs font-bold tracking-widest uppercase">CLIENT COMMAND CENTER</span>
        <h1 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white">
          MY PROFILE & BOOKINGS
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: User Card & Quick Actions */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-zinc-950 border border-white/20 p-6 rounded-2xl space-y-6 text-center">
            {user?.avatarUrl && (
              <img src={user.avatarUrl} alt={user.name} className="w-24 h-24 rounded-full mx-auto object-cover border-2 border-accent" />
            )}
            <div className="space-y-1">
              <h2 className="font-display font-black text-2xl text-white uppercase">{user ? user.name : 'Jayden Vance'}</h2>
              <span className="text-xs font-semibold text-zinc-400">{user ? user.email : 'jayden@dopechop.com'}</span>
              <div className="pt-2">
                <span className="text-[10px] font-bold text-accent tracking-widest uppercase px-3 py-1 bg-accent/10 border border-accent/30 rounded-full inline-block">
                  VIP CLIENT MEMBER
                </span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-900 border border-white/10 flex justify-between items-center text-sm font-medium">
              <span className="text-zinc-400">Wallet Balance:</span>
              <span className="font-display font-black text-accent text-lg">
                ${user ? user.walletBalance.toFixed(2) : '185.00'}
              </span>
            </div>

            <div className="space-y-3 pt-2">
              <Link href="/book" className="w-full btn-dope block text-xs py-3">
                BOOK NEW APPOINTMENT
              </Link>
              <Link href="/wallet" className="w-full btn-dope-outline block text-xs py-3">
                TOP UP WALLET BALANCE
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Bookings List */}
        <div className="lg:col-span-8 bg-zinc-950 border border-white/20 p-6 sm:p-8 rounded-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-accent" />
              <h3 className="font-display font-black text-xl uppercase tracking-wider text-white">
                MY APPOINTMENTS
              </h3>
            </div>
            <span className="text-xs font-bold text-zinc-400 uppercase">
              {bookings.length} RESERVATIONS
            </span>
          </div>

          <div className="space-y-4">
            {bookings.length === 0 ? (
              <div className="text-center py-12 space-y-3">
                <Scissors className="w-10 h-10 text-zinc-600 mx-auto" />
                <p className="text-zinc-400 text-sm">No active bookings yet.</p>
                <Link href="/book" className="btn-dope-neon text-xs inline-block">
                  BOOK YOUR FIRST CUT
                </Link>
              </div>
            ) : (
              bookings.map((b) => (
                <div key={b.id} className="p-6 rounded-xl bg-zinc-900 border border-white/10 hover:border-white/30 space-y-4 transition-colors">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-white/10 pb-4">
                    <div>
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">REF: #{b.id}</span>
                      <h4 className="font-display font-black text-xl text-white uppercase">{b.serviceName}</h4>
                    </div>
                    <span className={`self-start sm:self-auto text-xs font-black uppercase px-3 py-1 rounded border ${
                      b.status === 'CONFIRMED'
                        ? 'bg-emerald-950 text-accent border-accent/40'
                        : b.status === 'COMPLETED'
                        ? 'bg-zinc-800 text-zinc-300 border-white/20'
                        : 'bg-red-950 text-red-400 border-red-500/40'
                    }`}>
                      {b.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-medium text-zinc-400">
                    <div>
                      <span className="block text-[10px] text-zinc-500 uppercase">STYLIST / BARBER</span>
                      <strong className="text-white text-sm">{b.barberName || 'Marcus Knox'}</strong>
                    </div>
                    <div>
                      <span className="block text-[10px] text-zinc-500 uppercase">DATE & TIME</span>
                      <strong className="text-white text-sm">{b.date} @ {b.timeSlot}</strong>
                    </div>
                    <div>
                      <span className="block text-[10px] text-zinc-500 uppercase">TOTAL PAID</span>
                      <strong className="text-accent text-sm">${b.totalPrice.toFixed(2)} ({b.paymentMethod})</strong>
                    </div>
                  </div>

                  {b.notes && (
                    <div className="text-xs text-zinc-400 bg-zinc-950 p-3 rounded border border-white/5">
                      <span className="font-bold text-white uppercase">Notes: </span>
                      {b.notes}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
