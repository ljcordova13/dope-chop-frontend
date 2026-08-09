'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';

interface CalendarPickerProps {
  selectedDate: string; // YYYY-MM-DD
  onSelectDate: (date: string) => void;
}

export default function CalendarPicker({ selectedDate, onSelectDate }: CalendarPickerProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 7, 1)); // August 2026

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayIndex = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

  const monthNames = [
    'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
    'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'
  ];

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const formatDateString = (day: number) => {
    const year = currentMonth.getFullYear();
    const month = String(currentMonth.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    return `${year}-${month}-${dayStr}`;
  };

  const dayHeaders = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  return (
    <div className="bg-zinc-950 border border-white/20 p-6 rounded-xl shadow-2xl">
      {/* Month Header Controls */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <CalendarIcon className="w-5 h-5 text-accent" />
          <h3 className="font-display font-black text-xl tracking-wider text-white">
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrevMonth}
            className="w-9 h-9 bg-zinc-900 border border-white/20 hover:border-accent hover:bg-white hover:text-black rounded flex items-center justify-center transition-all text-white"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            className="w-9 h-9 bg-zinc-900 border border-white/20 hover:border-accent hover:bg-white hover:text-black rounded flex items-center justify-center transition-all text-white"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Weekday Labels */}
      <div className="grid grid-cols-7 gap-2 mb-3 text-center">
        {dayHeaders.map((day) => (
          <span key={day} className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
            {day}
          </span>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-2">
        {/* Empty padding cells */}
        {Array.from({ length: firstDayIndex }).map((_, index) => (
          <div key={`empty-${index}`} className="h-11" />
        ))}

        {/* Month Day cells */}
        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;
          const dateStr = formatDateString(day);
          const isSelected = dateStr === selectedDate;
          const isToday = day === 10 && currentMonth.getMonth() === 7;

          return (
            <button
              key={dateStr}
              type="button"
              onClick={() => onSelectDate(dateStr)}
              className={`h-11 rounded font-display font-bold text-sm transition-all duration-200 flex flex-col items-center justify-center relative border ${
                isSelected
                  ? 'bg-accent text-black border-accent font-black shadow-[0_0_15px_rgba(0,255,102,0.4)] scale-105'
                  : 'bg-zinc-900/80 text-white border-white/10 hover:border-white hover:bg-zinc-800'
              }`}
            >
              <span>{day}</span>
              {isToday && !isSelected && (
                <span className="w-1.5 h-1.5 bg-accent rounded-full absolute bottom-1" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
