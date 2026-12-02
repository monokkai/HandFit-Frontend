"use client";

import { useState } from "react";
import { Box, Center, HStack, Text, VStack } from "@chakra-ui/react";
import { FaArrowLeft } from "react-icons/fa";
import { useParams, useRouter } from "next/navigation";
import LoadingState from "@/shared/components/feedback/LoadingState";
import AlertWithAction from "@/shared/components/feedback/AlertWithAction";
import { useLevelData } from "../../hooks/useLevelData";
import { useWorkoutTimer } from "../../hooks/useWorkoutTimer";
import LevelIntro from "./LevelIntro";
import VideoPlayer from "./VideoPlayer";
import WorkoutControls from "./WorkoutControls";
import WorkoutList from "./WorkoutList";
import CompletionScreen from "./CompletionScreen";

export default function TrainingLevelPage() {
  const params = useParams();
  const router = useRouter();
  const levelId = Number(params?.id);
  const { levelData, loading, error } = useLevelData(levelId);
  const [selectedWorkout, setSelectedWorkout] = useState<number | null>(null);

  const {
    isPlaying,
    timeLeft,
    completedWorkouts,
    showCompletion,
    earnedXP,
    startWorkout,
    pauseWorkout,
    stopWorkout,
    completeLevel,
  } = useWorkoutTimer({
    levelData,
    onComplete: () => {},
  });

  const handleStart = () => {
    if (!selectedWorkout && levelData?.workouts.length) {
      setSelectedWorkout(levelData.workouts[0].id);
    }
    startWorkout();
  };

  const handleStop = () => {
    stopWorkout();
    setSelectedWorkout(null);
  };

  const handleWorkoutSelect = (workoutId: number) => {
    if (!isPlaying) {
      setSelectedWorkout(workoutId);
    }
  };

  if (loading) {
    return <LoadingState text="Loading level data..." />;
  }

  if (error) {
    return (
      <AlertWithAction
        message={error}
        actionLabel="Back to Trainings"
        actionIcon={<FaArrowLeft />}
        onAction={() => router.back()}
      />
    );
  }

  if (!levelData) {
    return (
      <Center minH="400px">
        <Text>Level not found</Text>
      </Center>
    );
  }

  if (showCompletion) {
    return (
      <CompletionScreen earnedXP={earnedXP} onContinue={() => router.back()} />
    );
  }

  return (
    <Box minH="100vh" bg="gray.50">
      <Box maxW="container.xl" mx="auto" p={6}>
        <LevelIntro level={levelData} onBack={() => router.back()} />

        <HStack
          spacing={{ base: 4, lg: 8 }}
          align="start"
          flexDir={{ base: "column", lg: "row" }}
        >
          <Box flex={1} w="full">
            <VStack spacing={4}>
              <VideoPlayer
                selectedWorkoutId={selectedWorkout}
                isPlaying={isPlaying}
                timeLeft={timeLeft}
                currentWorkoutTitle={
                  levelData.workouts.find((w) => w.id === selectedWorkout)
                    ?.title
                }
                level={levelId}
              />

              <WorkoutControls
                selectedWorkout={selectedWorkout}
                isPlaying={isPlaying}
                onStart={handleStart}
                onPause={pauseWorkout}
                onStop={handleStop}
                onCompleteLevel={completeLevel}
              />
            </VStack>
          </Box>

          <Box flex={1} w="full">
            <WorkoutList
              workouts={levelData.workouts}
              selectedWorkout={selectedWorkout}
              completedWorkouts={completedWorkouts}
              isPlaying={isPlaying}
              onWorkoutSelect={handleWorkoutSelect}
            />
          </Box>
        </HStack>
      </Box>
    </Box>
  );
}
