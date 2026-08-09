'use client';

import React, { useState, useEffect } from 'react';
import { api, User, Transaction } from '@/lib/api';
import { Wallet, CreditCard, Plus, ArrowUpRight, ArrowDownLeft, Sparkles, CheckCircle2, History, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function WalletPage() {
  const [user, setUser] = useState<User | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [topUpAmount, setTopUpAmount] = useState<number>(100);
  const [loading, setLoading] = useState<boolean>(false);
  const [successNotice, setSuccessNotice] = useState<string>('');

  useEffect(() => {
    loadWalletData();
  }, []);

  const loadWalletData = async () => {
    const u = await api.getUser();
    const txns = await api.getTransactions();
    setUser(u);
    setTransactions(txns);
  };

  const handleTopUp = async (amountToReload: number) => {
    setLoading(true);
    setSuccessNotice('');

    const res = await api.topUpWallet(amountToReload);
    setLoading(false);

    if (res.success) {
      setSuccessNotice(res.message);
      loadWalletData();
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.5 }
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Title Header */}
      <div className="border-b border-white/10 pb-6 space-y-2">
        <span className="text-accent font-display text-xs font-bold tracking-widest uppercase">FINANCIAL SYSTEM</span>
        <h1 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white">
          DOPE DIGITAL WALLET
        </h1>
      </div>

      {successNotice && (
        <div className="bg-emerald-950/90 border-2 border-accent text-accent p-4 rounded-xl flex items-center justify-between shadow-[0_0_20px_rgba(0,255,102,0.3)]">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span className="text-sm font-bold">{successNotice}</span>
          </div>
          <button onClick={() => setSuccessNotice('')} className="text-xs uppercase font-extrabold hover:underline">
            DISMISS
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Balance Display & Quick Reload */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* DIGITAL WALLET CARD */}
          <div className="bg-gradient-to-br from-zinc-900 via-black to-zinc-950 border-2 border-white/20 p-8 rounded-2xl space-y-8 relative overflow-hidden shadow-2xl">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">DOPE CHOP MEMBER CARD</span>
                <h3 className="font-display font-black text-xl text-white uppercase">{user ? user.name : 'Jayden Vance'}</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-accent">
                <Wallet className="w-5 h-5" />
              </div>
            </div>

            <div className="space-y-1 pt-4 border-t border-white/10">
              <span className="text-xs text-zinc-400 font-bold uppercase tracking-wider">AVAILABLE BALANCE</span>
              <div className="font-display font-black text-5xl text-accent tracking-tight">
                ${user ? user.walletBalance.toFixed(2) : '185.00'}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-zinc-400 pt-2">
              <span>CARD ID: DC-9842-2026</span>
              <span className="text-accent font-bold">10% RELOAD BONUS ACTIVE</span>
            </div>

            {/* Glowing Accent */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-accent/10 rounded-full blur-2xl pointer-events-none" />
          </div>

          {/* MOCK TOP-UP CARD */}
          <div className="bg-zinc-950 border border-white/20 p-6 rounded-2xl space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="font-display font-black text-lg text-white uppercase tracking-wider">
                MOCK WALLET TOP-UP
              </h4>
              <Sparkles className="w-4 h-4 text-accent" />
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              Select an instant reload amount below to test balance updating and automatic checkout deduction.
            </p>

            <div className="grid grid-cols-3 gap-3">
              {[25, 50, 100].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setTopUpAmount(amt)}
                  className={`p-3 rounded-xl border text-center font-display font-black transition-all ${
                    topUpAmount === amt
                      ? 'bg-accent text-black border-accent shadow-[0_0_15px_rgba(0,255,102,0.3)]'
                      : 'bg-zinc-900 text-white border-white/10 hover:border-white'
                  }`}
                >
                  <div className="text-lg">${amt}</div>
                  {amt >= 100 && <div className="text-[9px] uppercase font-bold">+ $10 BONUS</div>}
                  {amt === 50 && <div className="text-[9px] uppercase font-bold">+ $5 BONUS</div>}
                </button>
              ))}
            </div>

            <button
              onClick={() => handleTopUp(topUpAmount)}
              disabled={loading}
              className="w-full btn-dope-neon py-3.5 text-sm flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>{loading ? 'RELOADING...' : `CONFIRM $${topUpAmount} MOCK TOP-UP`}</span>
            </button>
          </div>

        </div>

        {/* RIGHT COLUMN: Transaction History Ledger */}
        <div className="lg:col-span-7 bg-zinc-950 border border-white/20 p-6 sm:p-8 rounded-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <History className="w-5 h-5 text-accent" />
              <h3 className="font-display font-black text-xl uppercase tracking-wider text-white">
                TRANSACTION LEDGER
              </h3>
            </div>
            <span className="text-xs font-bold text-zinc-400 uppercase">
              {transactions.length} ENTRIES
            </span>
          </div>

          <div className="space-y-4">
            {transactions.map((txn) => {
              const isTopUp = txn.type === 'TOP_UP' || txn.type === 'REFUND';
              return (
                <div
                  key={txn.id}
                  className="p-4 rounded-xl bg-zinc-900/80 border border-white/10 flex items-center justify-between hover:border-white/30 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                      isTopUp ? 'bg-emerald-950 text-accent border border-accent/40' : 'bg-zinc-800 text-white'
                    }`}>
                      {isTopUp ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-white uppercase">{txn.description}</h4>
                      <span className="text-[10px] text-zinc-500 font-semibold block">
                        {new Date(txn.createdAt).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className={`font-display font-black text-base ${isTopUp ? 'text-accent' : 'text-white'}`}>
                      {isTopUp ? '+' : '-'}${txn.amount.toFixed(2)}
                    </span>
                    <span className="text-[9px] uppercase font-bold text-zinc-400 block tracking-widest">
                      {txn.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
