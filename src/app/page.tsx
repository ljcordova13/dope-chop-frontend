'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Scissors,
  Wallet,
  Calendar,
  Tag,
  Shirt,
  Info,
  Repeat,
  History,
  ArrowDownLeft,
  ArrowUpRight,
  Plus,
  X,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  User as UserIcon
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { WalletService } from '@/services/walletService';

export default function WebDashboardPage() {
  const { user, updateUserBalance } = useAuth();
  const [activeTab, setActiveTab] = useState<'Wallet' | 'Savings' | 'Virtual Cards'>('Wallet');
  const [showBalance, setShowBalance] = useState(true);

  // Modals
  const [topUpModalOpen, setTopUpModalOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [transferModalOpen, setTransferModalOpen] = useState(false);
  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [activeServiceModal, setActiveServiceModal] = useState<string | null>(null);

  // Transfer Form State
  const [transferRecipient, setTransferRecipient] = useState('');
  const [transferAmount, setTransferAmount] = useState('');

  // Sample Transaction History
  const [transactions, setTransactions] = useState([
    { id: '1', title: 'Top-Up via Card', type: 'IN', amount: 500.00, date: 'Today, 02:15 PM' },
    { id: '2', title: 'Payment for Signature Cut', type: 'OUT', amount: 45.00, date: 'Aug 09, 2026' },
    { id: '3', title: 'Member Transfer to @marcus', type: 'OUT', amount: 100.00, date: 'Aug 07, 2026' },
    { id: '4', title: 'VIP Cashback Reward', type: 'IN', amount: 25.00, date: 'Aug 05, 2026' },
  ]);

  const currentBalance = user ? user.walletBalance : 8991.00;

  // Handle Top Up
  const handleTopUp = (amount: number) => {
    const bonus = WalletService.calculateBonus(amount);
    const total = amount + bonus;
    updateUserBalance(currentBalance + total);
    setTransactions(prev => [
      { id: Date.now().toString(), title: `Deposit (${bonus > 0 ? `+$${bonus} Bonus` : 'Card'})`, type: 'IN', amount: total, date: 'Just now' },
      ...prev
    ]);
    setTopUpModalOpen(false);
    alert(`Deposit Successful! ⚡ Added $${amount.toFixed(2)}${bonus > 0 ? ` + $${bonus} bonus cash` : ''} to your Dope Wallet.`);
  };

  // Handle Transfer
  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmt = parseFloat(transferAmount);
    if (!transferRecipient || isNaN(numAmt) || numAmt <= 0) {
      alert('Please enter a valid recipient and transfer amount.');
      return;
    }
    if (currentBalance < numAmt) {
      alert('Your available balance is lower than the transfer amount.');
      return;
    }

    updateUserBalance(currentBalance - numAmt);
    setTransactions(prev => [
      { id: Date.now().toString(), title: `Transfer to ${transferRecipient}`, type: 'OUT', amount: numAmt, date: 'Just now' },
      ...prev
    ]);
    setTransferRecipient('');
    setTransferAmount('');
    setTransferModalOpen(false);
    alert(`Transfer Completed! 💸 Successfully sent $${numAmt.toFixed(2)} to ${transferRecipient}.`);
  };

  // Handle Booking Pay
  const handlePayCut = () => {
    const price = 45.00;
    if (currentBalance < price) {
      alert('Please top up your Dope Wallet before booking.');
      return;
    }
    updateUserBalance(currentBalance - price);
    setTransactions(prev => [
      { id: Date.now().toString(), title: 'Haircut Reservation (Signature Fade)', type: 'OUT', amount: price, date: 'Just now' },
      ...prev
    ]);
    setBookingModalOpen(false);
    alert('Booking Confirmed! ✂️ Your haircut appointment has been reserved and deducted from your Dope Wallet.');
  };

  // Dispatcher for the 6 DOPE Services
  const handleServiceClick = (serviceName: string) => {
    if (serviceName === 'Cuts' || serviceName === 'Calendar') {
      setBookingModalOpen(true);
    } else if (serviceName === 'Top Up') {
      setTopUpModalOpen(true);
    } else {
      setActiveServiceModal(serviceName);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white pb-24">
      
      {/* WEB DASHBOARD HERO CONTAINER */}
      <div className="max-w-4xl mx-auto px-4 pt-8 space-y-6">
        
        {/* SEGMENTED TABS */}
        <div className="flex bg-zinc-900 p-1.5 rounded-2xl border border-white/10 max-w-md mx-auto">
          {(['Wallet', 'Savings', 'Virtual Cards'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                activeTab === tab
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {tab === 'Wallet' ? 'Wallet' : tab === 'Savings' ? 'Term Savings' : 'Virtual Cards'}
            </button>
          ))}
        </div>

        {/* INSPIRE MEMBERS GOLD METALLIC BALANCE CARD */}
        <div className="bg-white text-black rounded-3xl p-8 shadow-2xl border-2 border-amber-400/40 relative overflow-hidden">
          <div className="text-center mb-6">
            <h2 className="font-serif font-black text-2xl md:text-3xl text-amber-700 tracking-widest uppercase">
              INSPIRE MEMBERS
            </h2>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Available Balance</span>
              <button onClick={() => setShowBalance(!showBalance)} className="text-sm">
                {showBalance ? '👁' : '🙈'}
              </button>
            </div>
            <div className="font-display font-black text-4xl sm:text-5xl text-black">
              PHP <span className="tracking-tight">{showBalance ? currentBalance.toLocaleString('en-US', { minimumFractionDigits: 2 }) : '••••••'}</span>
            </div>
          </div>

          <div className="my-6 border-t border-zinc-200" />

          {/* Deposit & Withdraw Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setTopUpModalOpen(true)}
              className="bg-zinc-300 hover:bg-zinc-400 text-amber-950 font-black py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all shadow"
            >
              <ArrowDownLeft className="w-5 h-5 text-amber-900" />
              <span>Deposit</span>
            </button>

            <button
              onClick={() => setBookingModalOpen(true)}
              className="bg-amber-950 hover:bg-black text-white font-black py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all shadow"
            >
              <ArrowUpRight className="w-5 h-5 text-white" />
              <span>Withdraw</span>
            </button>
          </div>
        </div>

        {/* 4 FEATURE ACTION CARDS */}
        <div className="grid grid-cols-4 gap-3">
          <button
            onClick={() => setTransferModalOpen(true)}
            className="bg-zinc-900 hover:bg-zinc-800 border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-2 transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Repeat className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-zinc-200">Transfer</span>
          </button>

          <button
            onClick={() => setBookingModalOpen(true)}
            className="bg-zinc-900 hover:bg-zinc-800 border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-2 transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Scissors className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-zinc-200">Cuts Menu</span>
          </button>

          <button
            onClick={() => setActiveServiceModal('PROMO')}
            className="bg-zinc-900 hover:bg-zinc-800 border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-2 transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Tag className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-zinc-200">PROMO</span>
          </button>

          <button
            onClick={() => setHistoryModalOpen(true)}
            className="bg-zinc-900 hover:bg-zinc-800 border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-2 transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <History className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-zinc-200">History</span>
          </button>
        </div>

        {/* 6 DOPE CHOP SERVICES GRID */}
        <div className="bg-zinc-900 border border-white/10 rounded-3xl p-6 space-y-4">
          <h3 className="font-display font-black text-xl text-white tracking-wide">Services</h3>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
            
            {/* 1. Details */}
            <button
              onClick={() => handleServiceClick('Details')}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-zinc-800 border border-white/10 flex items-center justify-center text-white group-hover:border-accent group-hover:text-accent transition-all">
                <Info className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-zinc-300">Details</span>
            </button>

            {/* 2. Cuts */}
            <button
              onClick={() => handleServiceClick('Cuts')}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-zinc-800 border border-white/10 flex items-center justify-center text-white group-hover:border-accent group-hover:text-accent transition-all">
                <Scissors className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-zinc-300">Cuts</span>
            </button>

            {/* 3. PROMO */}
            <button
              onClick={() => handleServiceClick('PROMO')}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-zinc-800 border border-white/10 flex items-center justify-center text-white group-hover:border-accent group-hover:text-accent transition-all">
                <Tag className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-zinc-300">PROMO</span>
            </button>

            {/* 4. Calendar */}
            <button
              onClick={() => handleServiceClick('Calendar')}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-zinc-800 border border-white/10 flex items-center justify-center text-white group-hover:border-accent group-hover:text-accent transition-all">
                <Calendar className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-zinc-300">Calendar</span>
            </button>

            {/* 5. Top Up */}
            <button
              onClick={() => handleServiceClick('Top Up')}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-zinc-800 border border-white/10 flex items-center justify-center text-white group-hover:border-accent group-hover:text-accent transition-all">
                <Wallet className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-zinc-300">Top Up</span>
            </button>

            {/* 6. Cloths */}
            <button
              onClick={() => handleServiceClick('Cloths')}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-zinc-800 border border-white/10 flex items-center justify-center text-white group-hover:border-accent group-hover:text-accent transition-all">
                <Shirt className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-zinc-300">Cloths</span>
            </button>

          </div>
        </div>

      </div>

      {/* FLOATING ACTION BUTTON (FAB) */}
      <div className="fixed bottom-8 right-8 z-40">
        <button
          onClick={() => setBookingModalOpen(true)}
          className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-transform"
        >
          <Plus className="w-8 h-8 stroke-[3]" />
        </button>
      </div>

      {/* SERVICE MODALS (Details, PROMO, Cloths) */}
      {activeServiceModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-zinc-900 border border-emerald-500/50 rounded-3xl max-w-md w-full p-6 space-y-6 animate-in slide-in-from-bottom">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
              <h3 className="font-display font-black text-lg text-white uppercase">
                {activeServiceModal === 'Details' ? 'SHOP & BARBER DETAILS' : activeServiceModal === 'PROMO' ? 'ACTIVE DOPE PROMOS' : 'DOPE STREETWEAR CLOTHS'}
              </h3>
              <button onClick={() => setActiveServiceModal(null)} className="text-zinc-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            {activeServiceModal === 'Details' && (
              <div className="space-y-3 text-sm text-zinc-300">
                <p>💈 Location: 482 Fairfax Avenue, Los Angeles, CA</p>
                <p>⏰ Hours: Mon - Sat (9am - 8pm)</p>
                <p>⭐ Rating: 4.9/5 (1,240 Verified Customer Reviews)</p>
              </div>
            )}

            {activeServiceModal === 'PROMO' && (
              <div className="space-y-3">
                <div className="bg-zinc-800 p-4 rounded-xl space-y-1">
                  <p className="text-emerald-400 font-bold text-sm">🏷️ 10% WALLET RELOAD CASHBACK</p>
                  <p className="text-zinc-400 text-xs">Top up $100 or more to receive instant $10 bonus cash.</p>
                </div>
                <div className="bg-zinc-800 p-4 rounded-xl space-y-1">
                  <p className="text-emerald-400 font-bold text-sm">✂️ FIRST TIME MEMBER DISCOUNT</p>
                  <p className="text-zinc-400 text-xs">Get 15% off your first Signature Skin Fade.</p>
                </div>
              </div>
            )}

            {activeServiceModal === 'Cloths' && (
              <div className="space-y-3">
                <div className="bg-zinc-800 p-4 rounded-xl flex justify-between items-center">
                  <div>
                    <p className="font-bold text-white text-sm">👕 DOPE CHOP Heavyweight Hoodie</p>
                    <p className="text-zinc-400 text-xs">Obsidian Black • 450 GSM Cotton</p>
                  </div>
                  <span className="text-emerald-400 font-black text-sm">$75.00</span>
                </div>
                <div className="bg-zinc-800 p-4 rounded-xl flex justify-between items-center">
                  <div>
                    <p className="font-bold text-white text-sm">🧢 DOPE Razor Edge Snapback</p>
                    <p className="text-zinc-400 text-xs">High-Contrast Embroidery</p>
                  </div>
                  <span className="text-emerald-400 font-black text-sm">$35.00</span>
                </div>
              </div>
            )}

            <button
              onClick={() => setActiveServiceModal(null)}
              className="w-full bg-emerald-500 text-black font-black py-3.5 rounded-xl uppercase tracking-wider text-sm flex items-center justify-center gap-2 hover:bg-emerald-400 transition-all"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>CLOSE</span>
            </button>
          </div>
        </div>
      )}

      {/* TOP UP MODAL */}
      {topUpModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-zinc-900 border border-emerald-500/50 rounded-3xl max-w-md w-full p-6 space-y-6 animate-in slide-in-from-bottom">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
              <h3 className="font-display font-black text-lg text-white uppercase">DEPOSIT / RELOAD WALLET</h3>
              <button onClick={() => setTopUpModalOpen(false)} className="text-zinc-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <p className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Select an instant reload amount:</p>

            <div className="space-y-3">
              <button
                onClick={() => handleTopUp(1000)}
                className="w-full bg-zinc-800 hover:bg-zinc-700 p-4 rounded-2xl flex justify-between items-center font-bold text-white"
              >
                <span>PHP 1,000.00</span>
              </button>
              <button
                onClick={() => handleTopUp(2500)}
                className="w-full bg-zinc-800 hover:bg-zinc-700 p-4 rounded-2xl flex justify-between items-center font-bold text-white"
              >
                <span>PHP 2,500.00</span>
                <span className="text-emerald-400 text-xs">+ PHP 100 BONUS</span>
              </button>
              <button
                onClick={() => handleTopUp(5000)}
                className="w-full bg-emerald-500 text-black hover:bg-emerald-400 p-4 rounded-2xl flex justify-between items-center font-black"
              >
                <span>PHP 5,000.00</span>
                <span className="text-black text-xs uppercase font-extrabold">+ PHP 250 BONUS</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TRANSFER MODAL */}
      {transferModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-zinc-900 border border-emerald-500/50 rounded-3xl max-w-md w-full p-6 space-y-6 animate-in slide-in-from-bottom">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
              <h3 className="font-display font-black text-lg text-white uppercase">TRANSFER FUNDS</h3>
              <button onClick={() => setTransferModalOpen(false)} className="text-zinc-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleTransferSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-400 uppercase">Recipient Email / Username</label>
                <input
                  type="text"
                  required
                  value={transferRecipient}
                  onChange={e => setTransferRecipient(e.target.value)}
                  placeholder="e.g. @marcus or marcus@dopechop.com"
                  className="w-full bg-zinc-800 border border-zinc-700 p-3.5 rounded-xl text-white outline-none focus:border-emerald-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-400 uppercase">Amount (PHP)</label>
                <input
                  type="number"
                  required
                  value={transferAmount}
                  onChange={e => setTransferAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-zinc-800 border border-zinc-700 p-3.5 rounded-xl text-white outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-500 text-black font-black py-4 rounded-xl uppercase tracking-wider text-sm flex items-center justify-center gap-2 hover:bg-emerald-400 transition-all mt-4"
              >
                <Repeat className="w-5 h-5" />
                <span>COMPLETE TRANSFER</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* HISTORY MODAL */}
      {historyModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-zinc-900 border border-emerald-500/50 rounded-3xl max-w-md w-full p-6 space-y-6 max-h-[80vh] flex flex-col animate-in slide-in-from-bottom">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-4 shrink-0">
              <h3 className="font-display font-black text-lg text-white uppercase">TRANSACTION AUDIT LEDGER</h3>
              <button onClick={() => setHistoryModalOpen(false)} className="text-zinc-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="overflow-y-auto space-y-3 pr-1">
              {transactions.map((t) => (
                <div key={t.id} className="flex items-center justify-between p-3.5 bg-zinc-800/80 rounded-2xl border border-zinc-700/50">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs ${t.type === 'IN' ? 'bg-emerald-950 text-emerald-400' : 'bg-red-950 text-red-400'}`}>
                      {t.type === 'IN' ? '↓' : '↑'}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-white">{t.title}</p>
                      <p className="text-xs text-zinc-400">{t.date}</p>
                    </div>
                  </div>
                  <span className={`font-black text-sm ${t.type === 'IN' ? 'text-emerald-400' : 'text-white'}`}>
                    {t.type === 'IN' ? '+' : '-'}${t.amount.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* BOOKING MODAL */}
      {bookingModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-zinc-900 border border-emerald-500/50 rounded-3xl max-w-md w-full p-6 space-y-6 animate-in slide-in-from-bottom">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
              <h3 className="font-display font-black text-lg text-white uppercase">RESERVE HAIRCUT APPOINTMENT</h3>
              <button onClick={() => setBookingModalOpen(false)} className="text-zinc-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-2 text-sm">
              <p className="text-zinc-300 font-semibold">Service: <span className="text-white font-bold">Signature Dope Fade ($45.00)</span></p>
              <p className="text-zinc-300 font-semibold">Barber: <span className="text-white font-bold">Marcus "Razor" Knox</span></p>
            </div>

            <button
              onClick={handlePayCut}
              className="w-full bg-emerald-500 text-black font-black py-4 rounded-xl uppercase tracking-wider text-sm flex items-center justify-center gap-2 hover:bg-emerald-400 transition-all mt-4"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>CONFIRM & DEDUCT $45.00</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
