'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Scissors, Lock, Mail, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { api } from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please fill in both email and password fields.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    // Simulate Auth API check or call backend
    setTimeout(() => {
      setLoading(false);
      router.push('/');
    }, 800);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white text-black p-8 sm:p-12 rounded-3xl shadow-2xl border-2 border-black space-y-8 text-center relative overflow-hidden">
        
        {/* DOPE CHOP LOGO HEADER MATCHING WIREFRAME */}
        <div className="space-y-2 flex flex-col items-center">
          <div className="flex flex-col items-center leading-none relative">
            <span className="text-xs tracking-[0.4em] font-black text-black select-none -mb-1 font-mono">
              |||||
            </span>
            <span className="font-display font-black text-4xl tracking-tighter text-black uppercase">
              DOPE
            </span>
            <div className="flex items-center gap-1 -mt-1">
              <Scissors className="w-5 h-5 text-black -rotate-45 stroke-[2.5]" />
              <span className="font-display font-black text-3xl tracking-tight text-black uppercase">
                CHOP<sup>®</sup>
              </span>
            </div>
          </div>
          <p className="text-xs font-bold tracking-widest text-zinc-500 uppercase pt-2">
            {isRegistering ? 'JOIN THE CUT CULTURE' : 'BARBERSHOP MEMBER LOGIN'}
          </p>
        </div>

        {errorMsg && (
          <div className="bg-red-50 border border-red-500 text-red-600 p-3 rounded-xl text-xs font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* LOGIN FORM MATCHING WIREFRAME */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {isRegistering && (
            <div className="space-y-1 text-left">
              <label className="text-[10px] font-black tracking-widest uppercase text-zinc-500 pl-2">FULL NAME</label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Jayden Vance"
                className="w-full bg-zinc-200 border-none p-4 rounded-full text-sm font-semibold text-black placeholder-zinc-500 outline-none focus:ring-2 focus:ring-black transition-all"
              />
            </div>
          )}

          <div className="space-y-1 text-left">
            <label className="text-[10px] font-black tracking-widest uppercase text-zinc-500 pl-2">EMAIL ADDRESS</label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="jayden@dopechop.com"
              className="w-full bg-zinc-200 border-none p-4 rounded-full text-sm font-semibold text-black placeholder-zinc-500 outline-none focus:ring-2 focus:ring-black transition-all"
            />
          </div>

          <div className="space-y-1 text-left">
            <label className="text-[10px] font-black tracking-widest uppercase text-zinc-500 pl-2">PASSWORD</label>
            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-zinc-200 border-none p-4 rounded-full text-sm font-semibold text-black placeholder-zinc-500 outline-none focus:ring-2 focus:ring-black transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white font-extrabold uppercase tracking-wider py-4 rounded-full transition-all duration-300 hover:bg-zinc-800 active:scale-95 text-sm mt-4 shadow-lg"
          >
            {loading ? 'AUTHENTICATING...' : (isRegistering ? 'CREATE ACCOUNT & GET $100' : 'LOG IN')}
          </button>
        </form>

        {/* WIREFRAME SECONDARY LINKS: CREATE ACCOUNT & FORGOT PASSWORD */}
        <div className="space-y-3 pt-2 text-xs font-extrabold tracking-wider uppercase">
          <div>
            <button
              onClick={() => setIsRegistering(!isRegistering)}
              className="text-black hover:text-accent-yellow transition-colors underline decoration-2 underline-offset-4"
            >
              {isRegistering ? 'ALREADY HAVE AN ACCOUNT? LOG IN' : 'CREATE ACCOUNT'}
            </button>
          </div>

          <div>
            <a href="#" className="text-zinc-500 hover:text-black transition-colors">
              FORGOT PASSWORD
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
