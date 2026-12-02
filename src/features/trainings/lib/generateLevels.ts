import { TrainingLevel } from "../types";

const WORKOUTS_PER_LEVEL = 3;
const MIN_LEVELS = 5;
const DIFFICULTIES = ["easy", "easy", "medium", "medium", "hard"];
const XP_VALUES = [50, 75, 100, 125, 150];

export const generateLevels = (totalWorkouts: number): TrainingLevel[] => {
  const levelCount = Math.ceil(totalWorkouts / WORKOUTS_PER_LEVEL);

  return Array.from(
    { length: Math.max(levelCount, MIN_LEVELS) },
    (_, index) => {
      const level = index + 1;

      return {
        id: level,
        title: `Level ${level}`,
        description: `Complete ${WORKOUTS_PER_LEVEL} exercises to unlock next level`,
        workoutCount: WORKOUTS_PER_LEVEL,
        difficulty: DIFFICULTIES[index] || "medium",
        xp: XP_VALUES[index] || 100,
      };
    },
  );
};
