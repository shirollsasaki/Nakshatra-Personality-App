"use client";

import { useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useBirthStore } from "@/store/birthStore";
import { DateInput } from "./DateInput";
import { TimeInput } from "./TimeInput";
import { CityAutocomplete } from "./CityAutocomplete";
import type { City } from "@/lib/cities";

interface BirthInputProps {
  onComplete: (data: {
    date: Date;
    time: string | null;
    timeUnknown: boolean;
    city: City;
  }) => void;
}

function StepIndicator({ currentStep }: { currentStep: number }) {
  const steps = [
    { num: 1, label: "Date" },
    { num: 2, label: "Time" },
    { num: 3, label: "City" },
  ];

  return (
    <div className="flex items-center justify-center gap-1 sm:gap-2 mb-6 px-4">
      {steps.map((step, index) => (
        <div key={step.num} className="flex items-center">
          <motion.div
            initial={false}
            animate={{
              scale: step.num === currentStep ? 1.1 : 1,
              backgroundColor: step.num < currentStep 
                ? "rgb(147, 51, 234)" 
                : step.num === currentStep 
                ? "rgba(255, 255, 255, 0.2)" 
                : "rgba(255, 255, 255, 0.1)",
            }}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
              step.num === currentStep ? "border-2 border-purple-500" : ""
            }`}
          >
            {step.num < currentStep ? (
              <motion.svg 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-4 h-4 text-white" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </motion.svg>
            ) : (
              <span className={step.num <= currentStep ? "text-white" : "text-white/40"}>
                {step.num}
              </span>
            )}
          </motion.div>
          {index < steps.length - 1 && (
            <motion.div
              initial={false}
              animate={{
                backgroundColor: step.num < currentStep 
                  ? "rgb(147, 51, 234)" 
                  : "rgba(255, 255, 255, 0.2)",
              }}
              className="w-6 sm:w-10 h-0.5 mx-1"
            />
          )}
        </div>
      ))}
    </div>
  );
}

export function BirthInput({ onComplete }: BirthInputProps) {
  const {
    step,
    date,
    time,
    timeUnknown,
    city,
    setDate,
    setTime,
    setTimeUnknown,
    setCity,
    nextStep,
    prevStep,
  } = useBirthStore();

  const handleDateChange = useCallback((newDate: Date) => {
    setDate(newDate);
  }, [setDate]);

  const handleTimeChange = useCallback((newTime: string | null) => {
    setTime(newTime);
  }, [setTime]);

  const handleUnknownChange = useCallback((unknown: boolean) => {
    setTimeUnknown(unknown);
  }, [setTimeUnknown]);

  const handleCityChange = useCallback((newCity: City) => {
    setCity(newCity);
  }, [setCity]);

  const handleSubmit = useCallback(() => {
    if (date && city) {
      onComplete({
        date,
        time,
        timeUnknown,
        city,
      });
    }
  }, [date, time, timeUnknown, city, onComplete]);

  return (
    <div className="w-full max-w-md mx-auto px-4">
      <StepIndicator currentStep={step} />
      
      <div className="relative min-h-[420px] sm:min-h-[450px]">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="date"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.25 }}
            >
              <DateInput
                value={date}
                onChange={handleDateChange}
                onNext={nextStep}
              />
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="time"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.25 }}
            >
              <TimeInput
                value={time}
                timeUnknown={timeUnknown}
                onChange={handleTimeChange}
                onUnknownChange={handleUnknownChange}
                onNext={nextStep}
                onBack={prevStep}
              />
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="city"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.25 }}
            >
              <CityAutocomplete
                value={city}
                onChange={handleCityChange}
                onSubmit={handleSubmit}
                onBack={prevStep}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="text-center text-white/30 text-xs mt-6 px-4">
        Your data stays on your device. We don't store personal information.
      </p>
    </div>
  );
}
