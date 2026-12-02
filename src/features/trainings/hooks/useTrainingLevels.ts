import { useState, useEffect } from "react";
import { useAuth } from "@/features/auth/context/AuthProvider";
import { fetchTrainingOverview } from "../api/trainingApi";
import { generateLevels } from "../lib/generateLevels";
import { TrainingLevel } from "../types";

export function useTrainingLevels() {
  const { user, isLoading: authLoading } = useAuth();
  const [levels, setLevels] = useState<TrainingLevel[]>([]);
  const [userXp, setUserXp] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Authentication token not found");
      }

      const { workouts, profile } = await fetchTrainingOverview(user.id, token);

      setUserXp(profile.totalXP || 0);
      setCurrentLevel(profile.currentLevel || 1);
      setLevels(generateLevels(workouts.length));
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && !authLoading) {
      fetchUserData();
    } else if (!authLoading && !user) {
      setLoading(false);
      setError("Please login to access training program");
    }
  }, [user, authLoading]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden && user && !authLoading) {
        fetchUserData();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [user, authLoading]);

  useEffect(() => {
    if (user && !authLoading) {
      const timer = setTimeout(() => {
        fetchUserData();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, []);

  return {
    user,
    authLoading,
    levels,
    userXp,
    currentLevel,
    loading,
    error,
    refetch: fetchUserData,
  };
}
