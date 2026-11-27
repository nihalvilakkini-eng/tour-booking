"use client";

import Link from "next/link";
import Image from "next/image";
import SearchBar from "./SearchBar";

type HeroSectionProps = {
  onSearch: (destination: string, activity: string) => void;
  onClear: () => void;
};

export default function HeroSection({
  onSearch,
  onClear,
}: HeroSectionProps) {
  return (
    <section className="relative min-h-[850px] lg:min-h-screen w-full max-w-full m-0 flex items-center overflow-hidden bg-[#070b0e] text-slate-100 pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-24">
      {/* Background Image: High resolution mountain landscape */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none w-full h-full">
        <Image
          src="/images/wayora-hero.png"
          alt="Discover peaks beyond the horizon - WAYORA"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-[center_35%]"
        />

        {/* Gradient overlays matching exact cinematic lighting in reference screenshot */}
        {/* 1. Deep dark vignette on the left to maximize text contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(5, 10, 16, 0.88) 0%, rgba(5, 10, 16, 0.72) 36%, rgba(5, 10, 16, 0.3) 58%, rgba(5, 10, 16, 0.05) 75%, transparent 100%)",
          }}
        />

        {/* 2. Top fade for seamless header visibility */}
        <div
          className="absolute inset-x-0 top-0 h-48"
          style={{
            background:
              "linear-gradient(180deg, rgba(0, 0, 0, 0.82) 0%, rgba(0, 0, 0, 0.38) 45%, transparent 100%)",
          }}
        />

        {/* 3. Bottom fade into the dark page background behind pine trees */}
        <div
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background:
              "linear-gradient(0deg, #0b1116 0%, rgba(11, 17, 22, 0.7) 35%, transparent 100%)",
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="max-w-[780px]">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 backdrop-blur-sm mb-5 sm:mb-6">
            <span className="text-amber-400 text-xs select-none">✦</span>
            <span className="text-amber-400 font-bold text-[11px] sm:text-xs tracking-[0.14em] uppercase">
              CURATED EXPEDITIONS &amp; LUXURY ESCAPES
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-extrabold tracking-tight text-white leading-[1.06] text-4xl sm:text-5xl md:text-6xl lg:text-[68px] xl:text-[72px] mb-5 sm:mb-6">
            <span>Discover peaks beyond</span>
            <br className="hidden sm:inline" />
            <span className="text-amber-400"> the horizon.</span>
          </h1>

          {/* Description */}
          <p className="text-slate-300 text-base sm:text-[17px] leading-[1.65] max-w-[580px] mb-7 sm:mb-8 font-normal">
            Step into golden-hour mountain trails, untouched valleys, and
            extraordinary journeys crafted for discerning explorers.
          </p>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-8 sm:mb-10">
            <Link
              href="#tour-results"
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-[15px] shadow-lg shadow-amber-500/25 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <span>Explore Expeditions</span>
              <span className="text-lg leading-none select-none">→</span>
            </Link>

            <div className="hidden sm:flex items-center pl-6 border-l border-white/20 h-8">
              <span className="text-slate-400 text-sm font-medium">
                Handpicked destinations across the globe
              </span>
            </div>
            <div className="sm:hidden w-full">
              <span className="text-slate-400 text-xs font-medium">
                Handpicked destinations across the globe
              </span>
            </div>
          </div>

          {/* Search Panel */}
          <SearchBar onSearch={onSearch} onClear={onClear} />
        </div>
      </div>
    </section>
  );
}
