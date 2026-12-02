"use client";

import { VStack, Heading, Alert, AlertIcon, Text } from "@chakra-ui/react";
import { IWorkout } from "../../types";
import WorkoutCard from "./WorkoutCard";

interface WorkoutListProps {
  workouts: IWorkout[];
  selectedWorkout: number | null;
  completedWorkouts: number[];
  isPlaying: boolean;
  onWorkoutSelect: (workoutId: number) => void;
}

export default function WorkoutList({
  workouts,
  selectedWorkout,
  completedWorkouts,
  isPlaying,
  onWorkoutSelect,
}: WorkoutListProps) {
  return (
    <VStack spacing={4} align="stretch">
      <Heading size="md" color="gray.700">
        Workouts ({workouts.length})
      </Heading>
      {workouts.length === 0 ? (
        <Alert status="info">
          <AlertIcon />
          <Text>No workouts available for this level yet.</Text>
        </Alert>
      ) : (
        workouts.map((workout) => (
          <WorkoutCard
            key={workout.id}
            workout={workout}
            isCompleted={completedWorkouts.includes(workout.id)}
            isCurrent={selectedWorkout === workout.id}
            onClick={() => !isPlaying && onWorkoutSelect(workout.id)}
          />
        ))
      )}
    </VStack>
  );
}
