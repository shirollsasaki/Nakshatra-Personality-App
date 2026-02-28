"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TimeInputProps {
  value: string | null;
  timeUnknown: boolean;
  onChange: (time: string | null) => void;
  onUnknownChange: (unknown: boolean) => void;
  onNext: () => void;
  onBack: () => void;
}

const HOURS = Array.from({ length: 24 }, (_, i) => i);
const MINUTES = Array.from({ length: 12 }, (_, i) => i * 5);

function formatHour(hour: number): string {
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${displayHour} ${period}`;
}

function formatMinute(minute: number): string {
  return minute.toString().padStart(2, "0");
}

function parseTime(time: string | null): { hour: number; minute: number } {
  if (!time) return { hour: 6, minute: 0 };
  const [h, m] = time.split(":").map(Number);
  return { hour: h || 0, minute: m || 0 };
}

function toTimeString(hour: number, minute: number): string {
  return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
}

function formatTimeDisplay(hour: number, minute: number): string {
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${displayHour}:${formatMinute(minute)} ${period}`;
}

function isMobileDevice(): boolean {
  if (typeof window === "undefined") return false;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
}

export function TimeInput({
  value,
  timeUnknown,
  onChange,
  onUnknownChange,
  onNext,
  onBack,
}: TimeInputProps) {
  const { hour: initialHour, minute: initialMinute } = parseTime(value);
  const [hour, setHour] = useState(initialHour);
  const [minute, setMinute] = useState(initialMinute);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(isMobileDevice());
  }, []);

  useEffect(() => {
    if (!timeUnknown) {
      onChange(toTimeString(hour, minute));
    }
  }, [hour, minute, timeUnknown, onChange]);

  const handleUnknownToggle = () => {
    const newValue = !timeUnknown;
    onUnknownChange(newValue);
    if (newValue) {
      onChange(null);
    } else {
      onChange(toTimeString(hour, minute));
    }
  };

  const handleNativeTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const timeValue = e.target.value;
    if (timeValue) {
      const [h, m] = timeValue.split(":").map(Number);
      setHour(h);
      setMinute(m);
    }
  };

  const nativeTimeValue = toTimeString(hour, minute);

  const selectClass = `
    w-full h-14 px-4 rounded-xl
    bg-white/10 backdrop-blur-sm
    border border-white/20
    text-white text-lg font-medium
    focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent
    appearance-none cursor-pointer
    transition-all duration-200
    disabled:opacity-40 disabled:cursor-not-allowed
    touch-manipulation
  `;

  const canProceed = timeUnknown || value !== null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full space-y-5"
    >
      <div className="text-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
          What time were you born? ⏰
        </h2>
        <p className="text-white/60 text-sm px-4">
          Birth time helps calculate your exact Moon position
        </p>
      </div>

      {isMobile ? (
        <div className="space-y-4">
          <div className="relative">
            <label className="text-xs text-white/50 uppercase tracking-wider pl-1 mb-2 block">
              Birth Time
            </label>
            <div className="relative">
              <input
                type="time"
                value={nativeTimeValue}
                onChange={handleNativeTimeChange}
                disabled={timeUnknown}
                className={`${selectClass} text-center`}
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className={`text-lg font-medium ${timeUnknown ? "text-white/40" : "text-white"}`}>
                  {formatTimeDisplay(hour, minute)}
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <label className="text-xs text-white/50 uppercase tracking-wider pl-1">
              Hour
            </label>
            <div className="relative">
              <select
                value={hour}
                onChange={(e) => setHour(Number(e.target.value))}
                disabled={timeUnknown}
                className={selectClass}
              >
                {HOURS.map((h) => (
                  <option key={h} value={h} className="bg-gray-900 text-white">
                    {formatHour(h)}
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
              Minute
            </label>
            <div className="relative">
              <select
                value={minute}
                onChange={(e) => setMinute(Number(e.target.value))}
                disabled={timeUnknown}
                className={selectClass}
              >
                {MINUTES.map((m) => (
                  <option key={m} value={m} className="bg-gray-900 text-white">
                    :{formatMinute(m)}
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

      <label className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 active:bg-white/15 transition-colors touch-manipulation">
        <input
          type="checkbox"
          checked={timeUnknown}
          onChange={handleUnknownToggle}
          className="w-6 h-6 rounded border-white/30 bg-white/10 text-purple-600 focus:ring-purple-500 focus:ring-offset-0 cursor-pointer"
        />
        <div className="flex-1 min-w-0">
          <span className="text-white font-medium block">I don't know my birth time</span>
          <p className="text-white/50 text-sm">We'll use sunrise time as default</p>
        </div>
      </label>

      {timeUnknown && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30"
        >
          <p className="text-amber-200 text-sm leading-relaxed">
            ⚠️ Without exact birth time, your Nakshatra might be approximate. 
            The Moon moves about 13° per day.
          </p>
        </motion.div>
      )}

      {!timeUnknown && !isMobile && (
        <p className="text-center text-white/40 text-sm">
          Selected: {formatTimeDisplay(hour, minute)}
        </p>
      )}

      <div className="pt-2 flex gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onBack}
          className="flex-1 h-14 rounded-xl bg-white/10 text-white font-semibold text-lg border border-white/20 hover:bg-white/15 active:bg-white/20 transition-colors touch-manipulation"
        >
          ← Back
        </motion.button>
        
        <motion.button
          whileHover={{ scale: canProceed ? 1.02 : 1 }}
          whileTap={{ scale: canProceed ? 0.98 : 1 }}
          onClick={onNext}
          disabled={!canProceed}
          className="flex-1 h-14 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold text-lg shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none active:scale-[0.98] touch-manipulation"
        >
          Next →
        </motion.button>
      </div>
    </motion.div>
  );
}
