import { useEffect, useState } from "react";
import axios from "axios";
import { TRAINING_URL } from "@/shared/config/api.config";
import { useAuth } from "@/features/auth/context/AuthProvider";
import ProfileData from "../types";

export type SettingItemData = {
  label: string;
  value: string;
  color: string;
};

const defaultSettings: SettingItemData[] = [
  { label: "Training Goal", value: "Not Set", color: "blue" },
  { label: "Difficulty Level", value: "Not Set", color: "orange" },
  { label: "Weekly Target", value: "Not Set", color: "green" },
  { label: "Rest Days", value: "Not Set", color: "purple" },
];

const buildSettings = ({
  trainingGoal = "Not Set",
  workoutsPerWeek = 3,
}: ProfileData): SettingItemData[] => [
  {
    label: "Training Goal",
    value: trainingGoal,
    color: "blue",
  },
  {
    label: "Difficulty Level",
    value: "Intermediate",
    color: "orange",
  },
  {
    label: "Weekly Target",
    value: `${workoutsPerWeek} workouts`,
    color: "green",
  },
  {
    label: "Rest Days",
    value:
      workoutsPerWeek >= 7 ? "No rest days" : `${7 - workoutsPerWeek} days`,
    color: "purple",
  },
];

export function useTrainingSettings() {
  const { user } = useAuth();
  const [settings, setSettings] = useState(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.id) return;

      try {
        const response = await axios.get<ProfileData>(
          `${TRAINING_URL}/user-profiles/${user.id}`,
        );
        setSettings(buildSettings(response.data));
      } catch (err) {
        console.error("Failed to load profile:", err);
        setError("Failed to load training settings");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  return { settings, loading, error };
}
