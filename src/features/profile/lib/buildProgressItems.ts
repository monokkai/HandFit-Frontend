import ProfileData from "../types";

export type ProgressItemData = {
  label: string;
  value: string;
  progress: number;
  color: string;
};

export const buildProgressItems = (
  profile: ProfileData | null,
): ProgressItemData[] => [
  {
    label: "Daily Goal",
    value: "0/1 exercises",
    progress: 0,
    color: "green",
  },
  {
    label: "Weekly Goal",
    value: profile
      ? `${Math.min(profile.totalWorkouts || 0, profile.workoutsPerWeek || 3)}/${profile.workoutsPerWeek || 3} exercises`
      : "0/3 exercises",
    progress: profile
      ? Math.min(
          100,
          ((profile.totalWorkouts || 0) / (profile.workoutsPerWeek || 3)) * 100,
        )
      : 0,
    color: "blue",
  },
  {
    label: "Monthly Challenge",
    value: profile
      ? `Level ${Math.floor((profile.totalWorkouts || 0) / 12)}`
      : "Level 0",
    progress: profile ? (((profile.totalWorkouts || 0) % 12) / 12) * 100 : 0,
    color: "purple",
  },
];
