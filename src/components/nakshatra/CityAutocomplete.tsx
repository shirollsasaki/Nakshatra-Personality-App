"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { searchCities, getCityByName, TOP_CITIES, type City } from "@/lib/cities";

interface CityAutocompleteProps {
  value: City | null;
  onChange: (city: City) => void;
  onSubmit: () => void;
  onBack: () => void;
}

export function CityAutocomplete({
  value,
  onChange,
  onSubmit,
  onBack,
}: CityAutocompleteProps) {
  const [query, setQuery] = useState(value?.name || "");
  const [results, setResults] = useState<City[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.length >= 2) {
      const searchResults = searchCities(query);
      setResults(searchResults);
      setIsOpen(searchResults.length > 0);
      setHighlightedIndex(0);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (city: City) => {
    setQuery(city.name);
    onChange(city);
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const handleQuickSelect = (cityName: string) => {
    const city = getCityByName(cityName);
    if (city) {
      handleSelect(city);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) => Math.min(prev + 1, results.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) => Math.max(prev - 1, 0));
        break;
      case "Enter":
        e.preventDefault();
        if (results[highlightedIndex]) {
          handleSelect(results[highlightedIndex]);
        }
        break;
      case "Escape":
        setIsOpen(false);
        break;
    }
  };

  const handleSubmit = async () => {
    if (!value) return;
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 100));
    onSubmit();
  };

  useEffect(() => {
    if (listRef.current && isOpen) {
      const highlighted = listRef.current.children[highlightedIndex] as HTMLElement;
      highlighted?.scrollIntoView({ block: "nearest" });
    }
  }, [highlightedIndex, isOpen]);

  const canSubmit = value !== null && !isLoading;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full space-y-5"
    >
      <div className="text-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
          Where were you born? 📍
        </h2>
        <p className="text-white/60 text-sm px-4">
          Birth location determines your timezone
        </p>
      </div>

      <div className="relative" ref={containerRef}>
        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => query.length >= 2 && setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search your city..."
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            className="w-full h-14 px-4 pr-10 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white text-lg placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all touch-manipulation"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && results.length > 0 && (
            <motion.div
              ref={listRef}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute z-50 w-full mt-2 py-2 rounded-xl bg-gray-900/95 backdrop-blur-lg border border-white/20 shadow-xl max-h-56 overflow-y-auto scrollbar-hide"
            >
              {results.map((city, index) => (
                <button
                  key={`${city.name}-${city.state}-${index}`}
                  onClick={() => handleSelect(city)}
                  className={`w-full px-4 py-3 text-left hover:bg-white/10 active:bg-white/15 transition-colors touch-manipulation ${
                    index === highlightedIndex ? "bg-white/10" : ""
                  }`}
                >
                  <p className="text-white font-medium truncate">{city.name}</p>
                  <p className="text-white/50 text-sm truncate">{city.state}</p>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="space-y-3">
        <p className="text-white/50 text-sm">Quick select:</p>
        <div className="flex flex-wrap gap-2">
          {TOP_CITIES.map((cityName) => (
            <motion.button
              key={cityName}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleQuickSelect(cityName)}
              className={`px-3 py-2 rounded-full text-sm font-medium border transition-all touch-manipulation ${
                value?.name === cityName
                  ? "bg-purple-600 border-purple-600 text-white"
                  : "bg-white/5 border-white/20 text-white/80 hover:bg-white/10 active:bg-white/15 hover:border-white/30"
              }`}
            >
              {cityName}
            </motion.button>
          ))}
        </div>
      </div>

      {value && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-green-500/10 border border-green-500/30"
        >
          <p className="text-green-200 text-sm flex items-center gap-2">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="truncate">
              Selected: <span className="font-medium">{value.name}, {value.state}</span>
            </span>
          </p>
        </motion.div>
      )}

      <div className="pt-2 flex gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onBack}
          disabled={isLoading}
          className="flex-1 h-14 rounded-xl bg-white/10 text-white font-semibold text-lg border border-white/20 hover:bg-white/15 active:bg-white/20 transition-colors disabled:opacity-50 touch-manipulation"
        >
          ← Back
        </motion.button>
        
        <motion.button
          whileHover={{ scale: canSubmit ? 1.02 : 1 }}
          whileTap={{ scale: canSubmit ? 0.98 : 1 }}
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="flex-1 h-14 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold text-lg shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none active:scale-[0.98] touch-manipulation"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Loading...
            </span>
          ) : (
            "Calculate ✨"
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}
