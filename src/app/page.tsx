"use client";

import { useState } from "react";
import HeroSection from "@/components/home/HeroSection";
import FeaturedTours from "@/components/home/FeaturedTours";
import PopularDestinations from "@/components/home/PopularDestinations";
import PopularExperiences from "@/components/home/PopularExperiences";
import HomeExperienceSections from "@/components/home/HomeExperienceSections";

export default function HomePage() {
  const [destination, setDestination] = useState("");
  const [activity, setActivity] = useState("");

  function handleSearch(newDestination: string, newActivity: string) {
    setDestination(newDestination);
    setActivity(newActivity);

    setTimeout(() => {
      document.getElementById("tour-results")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }

  function clearSearch() {
    setDestination("");
    setActivity("");
  }

  const isSearching = Boolean(destination || activity);

  return (
    <main className="min-h-screen w-full max-w-full m-0 p-0 overflow-x-hidden bg-[#0b1116] text-slate-100">
      <HeroSection
        onSearch={handleSearch}
        onClear={clearSearch}
      />

      <PopularDestinations />

      {isSearching ? (
        <FeaturedTours
          destination={destination}
          activity={activity}
          isSearching={isSearching}
        />
      ) : (
        <>
          <PopularExperiences />
          <FeaturedTours
            destination={destination}
            activity={activity}
            isSearching={isSearching}
          />
        </>
      )}

      <HomeExperienceSections />
    </main>
  );
}