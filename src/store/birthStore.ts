import { create } from "zustand";
import type { City } from "@/lib/cities";

interface BirthStore {
  step: number;
  date: Date | null;
  time: string | null;
  timeUnknown: boolean;
  city: City | null;
  
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setDate: (date: Date) => void;
  setTime: (time: string | null) => void;
  setTimeUnknown: (unknown: boolean) => void;
  setCity: (city: City) => void;
  reset: () => void;
  
  canProceed: () => boolean;
}

export const useBirthStore = create<BirthStore>((set, get) => ({
  step: 1,
  date: null,
  time: null,
  timeUnknown: false,
  city: null,
  
  setStep: (step) => set({ step }),
  
  nextStep: () => {
    const { step } = get();
    if (step < 3) set({ step: step + 1 });
  },
  
  prevStep: () => {
    const { step } = get();
    if (step > 1) set({ step: step - 1 });
  },
  
  setDate: (date) => set({ date }),
  
  setTime: (time) => set({ time, timeUnknown: false }),
  
  setTimeUnknown: (unknown) => set({ 
    timeUnknown: unknown, 
    time: unknown ? null : get().time 
  }),
  
  setCity: (city) => set({ city }),
  
  reset: () => set({
    step: 1,
    date: null,
    time: null,
    timeUnknown: false,
    city: null,
  }),
  
  canProceed: () => {
    const { step, date, time, timeUnknown, city } = get();
    
    switch (step) {
      case 1:
        return date !== null;
      case 2:
        return time !== null || timeUnknown;
      case 3:
        return city !== null;
      default:
        return false;
    }
  },
}));
