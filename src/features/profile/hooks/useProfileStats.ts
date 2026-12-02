import { useEffect, useState } from "react";
import { FaFire, FaMedal, FaDumbbell, FaTrophy } from "react-icons/fa";
import { useAuth } from "@/features/auth/context/AuthProvider";
import useUserProfile from "./useUserProfile";

export interface StatsData {
  label: string;
  value: string | number;
  icon: React.ElementType;
  color: string;
}

export function useProfileStats() {
  const { user } = useAuth();
  const { data: profile, loading, error, refetch } = useUserProfile(user?.id);
  const [stats, setStats] = useState<StatsData[]>([]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden && user?.id) {
        refetch();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [user?.id, refetch]);

  useEffect(() => {
    if (profile) {
      const {
        currentStreak = 0,
        totalWorkouts = 0,
        totalXP = 0,
        currentLevel = 1,
      } = profile;

      setStats([
        {
          label: "Current Level",
          value: currentLevel,
          icon: FaTrophy,
          color: "blue",
        },
        {
          label: "Total XP",
          value: totalXP,
          icon: FaFire,
          color: "yellow",
        },
        {
          label: "Exercises Done",
          value: totalWorkouts,
          icon: FaDumbbell,
          color: "green",
        },
        {
          label: "Current Streak",
          value: currentStreak,
          icon: FaMedal,
          color: "purple",
        },
      ]);
    }
  }, [profile]);

  return { stats, loading, error };
}
