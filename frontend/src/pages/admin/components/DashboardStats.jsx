import { useEffect } from "react";
import { Library, ListMusic, Mic2, Users } from "lucide-react";
import { useMusicStore } from "@/stores/useMusicStore";
import { StatsCard } from "@/pages/admin/components/StatsCard";

export function DashboardStats() {
  const { stats, fetchStats } = useMusicStore();

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const cards = [
    { icon: ListMusic, label: "Total Songs", value: stats.totalSongs, iconColor: "text-brand" },
    { icon: Library, label: "Total Albums", value: stats.totalAlbums, iconColor: "text-violet-400" },
    { icon: Users, label: "Total Users", value: stats.totalUsers, iconColor: "text-sky-400" },
    { icon: Mic2, label: "Total Artists", value: stats.totalArtists, iconColor: "text-amber-400" },
  ];

  return (
    <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
      {cards.map((card) => (
        <StatsCard key={card.label} {...card} />
      ))}
    </div>
  );
}
