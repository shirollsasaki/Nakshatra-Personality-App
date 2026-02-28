"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";

interface DateInputProps {
  value: Date | null;
  onChange: (date: Date) => void;
  onNext: () => void;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 100 }, (_, i) => CURRENT_YEAR - i);

function getDaysInMonth(month: number, year: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function isMobileDevice(): boolean {
  if (typeof window === "undefined") return false;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
}

function formatDateForInput(date: Date): string {
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function DateInput({ value, onChange, onNext }: DateInputProps) {
  const [day, setDay] = useState<number>(value?.getDate() || 1);
  const [month, setMonth] = useState<number>(value?.getMonth() || 0);
  const [year, setYear] = useState<number>(value?.getFullYear() || 2000);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(isMobileDevice());
  }, []);

  const daysInMonth = getDaysInMonth(month, year);
  const days = useMemo(
    () => Array.from({ length: daysInMonth }, (_, i) => i + 1),
    [daysInMonth]
  );

  useEffect(() => {
    if (day > daysInMonth) {
      setDay(daysInMonth);
    }
  }, [month, year, day, daysInMonth]);

  useEffect(() => {
    const newDate = new Date(year, month, day);
    onChange(newDate);
  }, [day, month, year, onChange]);

  const handleNativeDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const dateValue = e.target.value;
    if (dateValue) {
      const [y, m, d] = dateValue.split("-").map(Number);
      setYear(y);
      setMonth(m - 1);
      setDay(d);
    }
  };

  const currentDate = new Date(year, month, day);
  const nativeDateValue = formatDateForInput(currentDate);
  const maxDate = formatDateForInput(new Date());
  const minDate = `${CURRENT_YEAR - 100}-01-01`;

  const selectClass = `
    w-full h-14 px-4 rounded-xl
    bg-white/10 backdrop-blur-sm
    border border-white/20
    text-white text-lg font-medium
    focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent
    appearance-none cursor-pointer
    transition-all duration-200
    touch-manipulation
  `;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full space-y-6"
    >
      <div className="text-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
          When were you born? 🎂
        </h2>
        <p className="text-white/60 text-sm px-4">
          Your birth date determines your Moon position
        </p>
      </div>

      {isMobile ? (
        <div className="space-y-4">
          <div className="relative">
            <label className="text-xs text-white/50 uppercase tracking-wider pl-1 mb-2 block">
              Birth Date
            </label>
            <div className="relative">
              <input
                type="date"
                value={nativeDateValue}
                onChange={handleNativeDateChange}
                max={maxDate}
                min={minDate}
                className={`${selectClass} text-center`}
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-white text-lg font-medium">
                  {MONTHS[month].slice(0, 3)} {day}, {year}
                </span>
              </div>
            </div>
          </div>
          <p className="text-center text-white/40 text-sm">
            Tap to select your birth date
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <div className="space-y-2">
            <label className="text-xs text-white/50 uppercase tracking-wider pl-1">
              Day
            </label>
            <div className="relative">
              <select
                value={day}
                onChange={(e) => setDay(Number(e.target.value))}
                className={selectClass}
              >
                {days.map((d) => (
                  <option key={d} value={d} className="bg-gray-900 text-white">
                    {d}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-5 h-5 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs text-white/50 uppercase tracking-wider pl-1">
              Month
            </label>
            <div className="relative">
              <select
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
                className={selectClass}
              >
                {MONTHS.map((m, i) => (
                  <option key={m} value={i} className="bg-gray-900 text-white">
                    {m.slice(0, 3)}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-5 h-5 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs text-white/50 uppercase tracking-wider pl-1">
              Year
            </label>
            <div className="relative">
              <select
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className={selectClass}
              >
                {YEARS.map((y) => (
                  <option key={y} value={y} className="bg-gray-900 text-white">
                    {y}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-5 h-5 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}

      {!isMobile && (
        <p className="text-center text-white/40 text-sm">
          Selected: {MONTHS[month]} {day}, {year}
        </p>
      )}

      <div className="pt-2">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onNext}
          className="w-full h-14 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold text-lg shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all active:scale-[0.98] touch-manipulation"
        >
          Next →
        </motion.button>
      </div>
    </motion.div>
  );
}
