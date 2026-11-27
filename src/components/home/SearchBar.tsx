"use client";

import { FormEvent, useState } from "react";

type SearchBarProps = {
  onSearch: (destination: string, activity: string) => void;
  onClear: () => void;
};

export default function SearchBar({
  onSearch,
  onClear,
}: SearchBarProps) {
  const [destination, setDestination] = useState("");
  const [activity, setActivity] = useState("");

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(destination.trim(), activity.trim());
  }

  function handleClear() {
    setDestination("");
    setActivity("");
    onClear();
  }

  return (
    <form
      onSubmit={handleSearch}
      className="w-full max-w-[690px] rounded-2xl border border-amber-500/40 bg-[#070d13]/75 backdrop-blur-md shadow-2xl p-2 sm:p-2.5 sm:pl-7 transition-all duration-300 hover:border-amber-500/60"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-2">
        {/* Destination Field */}
        <div className="flex-1 min-w-0 px-2 sm:px-0">
          <div className="flex items-center gap-1.5 text-amber-400 font-extrabold text-[10.5px] tracking-[0.14em] uppercase select-none">
            <span className="text-red-500 text-xs leading-none">📍</span>
            <span>DESTINATION</span>
          </div>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Where do you want to go?"
            className="w-full bg-transparent text-white placeholder:text-slate-400 text-sm font-medium outline-none border-none p-0 mt-1 truncate"
          />
        </div>

        {/* Divider */}
        <div className="hidden sm:block w-px h-9 bg-white/15 mx-3 sm:mx-4 shrink-0" />
        <div className="sm:hidden w-full h-px bg-white/10" />

        {/* Experience Field */}
        <div className="flex-1 min-w-0 px-2 sm:px-0">
          <div className="flex items-center gap-1.5 text-amber-400 font-extrabold text-[10.5px] tracking-[0.14em] uppercase select-none">
            <span className="text-amber-400 text-xs leading-none">✦</span>
            <span>EXPERIENCE</span>
          </div>
          <input
            type="text"
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            placeholder="Hiking, beach, culture..."
            className="w-full bg-transparent text-white placeholder:text-slate-400 text-sm font-medium outline-none border-none p-0 mt-1 truncate"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          {(destination || activity) && (
            <button
              type="button"
              onClick={handleClear}
              className="text-slate-400 hover:text-white text-xs px-2 py-1 transition-colors cursor-pointer"
              title="Clear search"
            >
              Clear
            </button>
          )}

          <button
            type="submit"
            className="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shadow-md shadow-amber-500/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap cursor-pointer"
          >
            Search Tours
          </button>
        </div>
      </div>
    </form>
  );
}
