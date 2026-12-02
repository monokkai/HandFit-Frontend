import { useEffect } from "react";
import { useAuth } from "@/features/auth/context/AuthProvider";
import useUserProfile from "@/features/profile/hooks/useUserProfile";

const REFRESH_INTERVAL_MS = 5000;

export function useTrainingStats() {
  const { user } = useAuth();
  const { data: profile, loading, refetch } = useUserProfile(user?.id);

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
    const interval = setInterval(() => {
      if (user?.id) {
        refetch();
      }
    }, REFRESH_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [user?.id, refetch]);

  return {
    loading,
    stats: {
      totalXP: profile?.totalXP || 0,
      currentLevel: profile?.currentLevel || 1,
      totalWorkouts: profile?.totalWorkouts || 0,
      currentStreak: profile?.currentStreak || 0,
    },
  };
}
