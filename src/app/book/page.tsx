'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import CalendarPicker from '@/components/CalendarPicker';
import { api, Service, User } from '@/lib/api';
import { Calendar, Clock, Scissors, Wallet, CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BookPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [services, setServices] = useState<Service[]>([]);
  const [user, setUser] = useState<User | null>(null);

  // Booking Form State
  const [selectedServiceId, setSelectedServiceId] = useState<string>('');
  const [selectedBarberId, setSelectedBarberId] = useState<string>('usr-admin-01');
  const [selectedDate, setSelectedDate] = useState<string>('2026-08-12');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('02:00 PM');
  const [notes, setNotes] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'WALLET' | 'CARD' | 'CASH'>('WALLET');

  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successBooking, setSuccessBooking] = useState<any>(null);

  const barbers = [
    { id: 'usr-admin-01', name: 'Marcus "Razor" Knox', role: 'MASTER BARBER / OWNER', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80' },
    { id: 'usr-barber-02', name: 'Zack "Blade" Miller', role: 'SENIOR STYLIST & FADE SPECIALIST', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80' }
  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:30 PM',
    '02:00 PM', '03:30 PM', '05:00 PM', '06:30 PM', '07:30 PM'
  ];

  useEffect(() => {
    api.getServices().then((data) => {
      setServices(data);
      const querySrv = searchParams.get('serviceId');
      if (querySrv && data.some(s => s.id === querySrv)) {
        setSelectedServiceId(querySrv);
      } else if (data.length > 0) {
        setSelectedServiceId(data[0].id);
      }
    });

    api.getUser().then(setUser);
  }, [searchParams]);

  const selectedService = services.find(s => s.id === selectedServiceId);

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedServiceId) {
      setErrorMsg('Please select a service');
      return;
    }
    if (!selectedTimeSlot) {
      setErrorMsg('Please select an available time slot');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    const res = await api.createBooking({
      serviceId: selectedServiceId,
      barberId: selectedBarberId,
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      notes,
      paymentMethod
    });

    setLoading(false);

    if (res.success) {
      setSuccessBooking(res.booking);
      if (res.newBalance !== undefined && user) {
        setUser({ ...user, walletBalance: res.newBalance });
      }
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else {
      setErrorMsg(res.message);
    }
  };

  if (successBooking) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20">
        <div className="bg-zinc-950 border-2 border-accent p-8 sm:p-12 rounded-2xl text-center space-y-6 shadow-[0_0_50px_rgba(0,255,102,0.2)]">
          <div className="w-20 h-20 bg-accent text-black rounded-full mx-auto flex items-center justify-center font-black animate-bounce">
            <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
          </div>
          <div className="space-y-2">
            <span className="text-accent font-display text-xs font-bold uppercase tracking-widest">RESERVATION CONFIRMED</span>
            <h1 className="font-display font-black text-4xl uppercase text-white tracking-tight">
              YOU'RE BOOKED AT DOPE CHOP!
            </h1>
            <p className="text-zinc-400 text-sm max-w-md mx-auto">
              We look forward to giving you a crisp cut. A confirmation receipt has been generated.
            </p>
          </div>

          {/* Booking Summary Box */}
          <div className="bg-zinc-900 border border-white/10 p-6 rounded-xl text-left space-y-4 text-sm font-medium">
            <div className="flex justify-between border-b border-white/10 pb-3">
              <span className="text-zinc-400">Booking Reference:</span>
              <span className="font-display font-bold text-white uppercase">{successBooking.id}</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-3">
              <span className="text-zinc-400">Service:</span>
              <span className="font-display font-bold text-accent">{successBooking.serviceName}</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-3">
              <span className="text-zinc-400">Barber:</span>
              <span className="font-display font-bold text-white">{successBooking.barberName}</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-3">
              <span className="text-zinc-400">Date & Time:</span>
              <span className="font-display font-bold text-white">{successBooking.date} @ {successBooking.timeSlot}</span>
            </div>
            <div className="flex justify-between pt-1 text-base">
              <span className="text-zinc-400">Total Paid (Wallet):</span>
              <span className="font-display font-black text-white">${successBooking.totalPrice.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button onClick={() => setSuccessBooking(null)} className="btn-dope text-sm">
              BOOK ANOTHER APPOINTMENT
            </button>
            <button onClick={() => router.push('/profile')} className="btn-dope-outline text-sm">
              VIEW MY APPOINTMENTS
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Title Header */}
      <div className="border-b border-white/10 pb-6 space-y-2">
        <span className="text-accent font-display text-xs font-bold tracking-widest uppercase">DYNAMIC BOOKING ENGINE</span>
        <h1 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white">
          RESERVE YOUR CUT
        </h1>
      </div>

      {errorMsg && (
        <div className="bg-red-950/80 border border-red-500 text-red-200 p-4 rounded-xl flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 shrink-0 text-red-400" />
          <span className="text-sm font-semibold">{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleBook} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Service & Barber Selector */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* STEP 1: Select Service */}
          <div className="space-y-4">
            <h3 className="font-display font-black text-xl uppercase tracking-wider text-white flex items-center gap-3">
              <span className="w-7 h-7 rounded bg-white text-black text-xs flex items-center justify-center font-black">1</span>
              SELECT CUT OR SERVICE
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services.map((service) => {
                const isSelected = service.id === selectedServiceId;
                return (
                  <div
                    key={service.id}
                    onClick={() => setSelectedServiceId(service.id)}
                    className={`p-5 rounded-xl border cursor-pointer transition-all duration-200 flex flex-col justify-between ${
                      isSelected
                        ? 'bg-zinc-900 border-accent shadow-[0_0_20px_rgba(0,255,102,0.15)]'
                        : 'bg-zinc-950 border-white/10 hover:border-white/40'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                          {service.category}
                        </span>
                        <span className="font-display font-black text-lg text-accent">
                          ${service.price.toFixed(2)}
                        </span>
                      </div>
                      <h4 className="font-display font-bold text-white uppercase text-base">
                        {service.name}
                      </h4>
                      <p className="text-zinc-400 text-xs line-clamp-2">
                        {service.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-2 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400 font-medium">
                      <span>{service.durationMinutes} mins</span>
                      {isSelected && <span className="text-accent font-bold uppercase tracking-wider">SELECTED ✓</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* STEP 2: Select Barber */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h3 className="font-display font-black text-xl uppercase tracking-wider text-white flex items-center gap-3">
              <span className="w-7 h-7 rounded bg-white text-black text-xs flex items-center justify-center font-black">2</span>
              CHOOSE STYLIST / BARBER
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {barbers.map((b) => {
                const isSelected = b.id === selectedBarberId;
                return (
                  <div
                    key={b.id}
                    onClick={() => setSelectedBarberId(b.id)}
                    className={`p-4 rounded-xl border cursor-pointer flex items-center gap-4 transition-all ${
                      isSelected
                        ? 'bg-zinc-900 border-accent'
                        : 'bg-zinc-950 border-white/10 hover:border-white/40'
                    }`}
                  >
                    <img src={b.avatar} alt={b.name} className="w-14 h-14 rounded-full object-cover border border-white/20" />
                    <div>
                      <h4 className="font-display font-bold text-white uppercase text-sm">{b.name}</h4>
                      <span className="text-[10px] text-accent font-bold tracking-wider uppercase block">{b.role}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* STEP 3: Special Notes */}
          <div className="space-y-2 pt-4 border-t border-white/10">
            <label className="font-display font-bold text-sm text-zinc-300 uppercase tracking-wider">
              HAIRCUT NOTES / SPECIAL REQUESTS
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Low drop fade, trim top 1/2 inch, razor lineup..."
              rows={3}
              className="w-full bg-zinc-950 border border-white/20 focus:border-accent p-3 rounded-xl text-white text-sm outline-none transition-colors"
            />
          </div>

        </div>

        {/* RIGHT COLUMN: Calendar Date & Time Slot Matrix */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* STEP 4: Calendar Date Selection */}
          <div className="space-y-4">
            <h3 className="font-display font-black text-xl uppercase tracking-wider text-white flex items-center gap-3">
              <span className="w-7 h-7 rounded bg-white text-black text-xs flex items-center justify-center font-black">3</span>
              DATE & TIME SLOT
            </h3>

            <CalendarPicker
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
            />

            {/* Time Slot Matrix */}
            <div className="space-y-2 pt-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                AVAILABLE TIME SLOTS ({selectedDate})
              </label>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((slot) => {
                  const isSelected = slot === selectedTimeSlot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTimeSlot(slot)}
                      className={`py-2.5 rounded font-display text-xs font-bold uppercase transition-all ${
                        isSelected
                          ? 'bg-accent text-black font-black border border-accent shadow-[0_0_10px_rgba(0,255,102,0.4)]'
                          : 'bg-zinc-900 text-white border border-white/10 hover:border-white'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CHECKOUT SUMMARY CARD */}
          <div className="bg-zinc-950 border-2 border-white/20 p-6 rounded-2xl space-y-6">
            <h4 className="font-display font-black text-lg text-white uppercase tracking-wider border-b border-white/10 pb-3">
              CHECKOUT & PAYMENT
            </h4>

            <div className="space-y-3 text-sm font-medium">
              <div className="flex justify-between text-zinc-400">
                <span>Selected Service:</span>
                <span className="text-white font-bold">{selectedService?.name || '---'}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Duration:</span>
                <span className="text-white font-bold">{selectedService?.durationMinutes || 0} Minutes</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Your Dope Wallet Balance:</span>
                <span className="text-accent font-bold">${user ? user.walletBalance.toFixed(2) : '185.00'}</span>
              </div>
              <div className="flex justify-between text-lg font-black pt-3 border-t border-white/10">
                <span className="text-white">Total Amount Due:</span>
                <span className="text-accent">${selectedService ? selectedService.price.toFixed(2) : '0.00'}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-dope-neon py-4 text-base flex items-center justify-center gap-3"
            >
              <Wallet className="w-5 h-5 stroke-[2.5]" />
              <span>{loading ? 'PROCESSING...' : 'CONFIRM & DEDUCT FROM WALLET'}</span>
            </button>
          </div>

        </div>

      </form>

    </div>
  );
}
