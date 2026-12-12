import { useEffect } from "react";
import { useMusicStore } from "@/stores/useMusicStore";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { FeaturedSection } from "@/pages/home/components/FeaturedSection";
import { SectionGrid } from "@/pages/home/components/SectionGrid";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function HomePage() {
  const {
    featuredSongs,
    madeForYouSongs,
    trendingSongs,
    fetchFeaturedSongs,
    fetchMadeForYouSongs,
    fetchTrendingSongs,
    isLoading,
  } = useMusicStore();
  const { initializeQueue } = usePlayerStore();

  useEffect(() => {
    fetchFeaturedSongs();
    fetchMadeForYouSongs();
    fetchTrendingSongs();
  }, [fetchFeaturedSongs, fetchMadeForYouSongs, fetchTrendingSongs]);

  useEffect(() => {
    if (featuredSongs.length && madeForYouSongs.length && trendingSongs.length) {
      initializeQueue([...featuredSongs, ...madeForYouSongs, ...trendingSongs]);
    }
  }, [featuredSongs, madeForYouSongs, trendingSongs, initializeQueue]);

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold text-white">{getGreeting()}</h1>

      <FeaturedSection songs={featuredSongs} isLoading={isLoading} />

      <div className="mt-8 space-y-6">
        <SectionGrid title="Made For You" songs={madeForYouSongs} isLoading={isLoading} />
        <SectionGrid title="Trending" songs={trendingSongs} isLoading={isLoading} />
      </div>
    </div>
  );
}
