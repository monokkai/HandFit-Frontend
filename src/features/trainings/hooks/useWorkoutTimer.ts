import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/features/auth/context/AuthProvider";
import {
  saveLevelCompletion,
  saveWorkoutCompletion,
  updateProfileStats,
} from "../api/trainingApi";

const WORKOUT_SECONDS = 60;
const XP_PER_WORKOUT = 50;

interface UseWorkoutTimerProps {
  levelData: any;
  onComplete: () => void;
}

export const useWorkoutTimer = ({
  levelData,
  onComplete,
}: UseWorkoutTimerProps) => {
  const [currentWorkoutIndex, setCurrentWorkoutIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(WORKOUT_SECONDS);
  const [completedWorkouts, setCompletedWorkouts] = useState<number[]>([]);
  const [showCompletion, setShowCompletion] = useState(false);
  const [earnedXP, setEarnedXP] = useState(0);
  const { user } = useAuth();

  const completeWorkout = useCallback(
    async (workoutId: number) => {
      if (!user) return;

      try {
        await saveWorkoutCompletion(user.id, workoutId);
      } catch (error) {
        console.error("Failed to save workout completion:", error);
      }
    },
    [user],
  );

  const updateUserStats = useCallback(
    async (totalXP: number, totalWorkouts: number) => {
      if (!user) return;

      try {
        await updateProfileStats(user.id, {
          totalXP,
          totalWorkouts,
          currentLevel: Math.floor(totalXP / 100) + 1,
        });
      } catch (error) {
        console.error("Failed to update stats:", error);
      }
    },
    [user],
  );

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isPlaying && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isPlaying) {
      const currentWorkout = levelData?.workouts[currentWorkoutIndex];
      if (currentWorkout) {
        completeWorkout(currentWorkout.id);
        setCompletedWorkouts((prev) => [...prev, currentWorkout.id]);

        if (currentWorkoutIndex < (levelData?.workouts.length || 0) - 1) {
          setCurrentWorkoutIndex((prev) => prev + 1);
          setTimeLeft(WORKOUT_SECONDS);
        } else {
          const totalWorkouts = levelData?.workouts.length || 0;
          const totalXP = totalWorkouts * XP_PER_WORKOUT;
          setEarnedXP(totalXP);
          updateUserStats(totalXP, totalWorkouts);
          setIsPlaying(false);
          setShowCompletion(true);
          onComplete();
        }
      }
    }

    return () => clearInterval(interval);
  }, [
    isPlaying,
    timeLeft,
    currentWorkoutIndex,
    levelData,
    completeWorkout,
    updateUserStats,
    onComplete,
  ]);

  const startWorkout = () => {
    setTimeLeft(WORKOUT_SECONDS);
    setIsPlaying(true);
  };

  const pauseWorkout = () => {
    setIsPlaying(false);
  };

  const stopWorkout = () => {
    setIsPlaying(false);
    setTimeLeft(WORKOUT_SECONDS);
    setCurrentWorkoutIndex(0);
    setCompletedWorkouts([]);
  };

  const completeLevel = useCallback(async () => {
    if (!levelData?.workouts || !user) return;

    try {
      for (const workout of levelData.workouts) {
        await saveWorkoutCompletion(user.id, workout.id);
      }

      await saveLevelCompletion(user.id, levelData.id);

      const levelXP = levelData.workouts.length * XP_PER_WORKOUT;

      await updateProfileStats(user.id, {
        totalXP: levelXP,
        totalWorkouts: levelData.workouts.length,
        currentLevel: levelData.id + 1,
      });

      setCompletedWorkouts(levelData.workouts.map((w: any) => w.id));
      setEarnedXP(levelXP);
      setIsPlaying(false);
      setShowCompletion(true);
      onComplete();
    } catch (error) {
      console.error("Failed to complete level:", error);
    }
  }, [levelData, user, onComplete]);

  return {
    currentWorkoutIndex,
    isPlaying,
    timeLeft,
    completedWorkouts,
    showCompletion,
    earnedXP,
    startWorkout,
    pauseWorkout,
    stopWorkout,
    completeLevel,
  };
};
