"use client";

import {
  Badge,
  Box,
  Heading,
  HStack,
  SimpleGrid,
  VStack,
} from "@chakra-ui/react";
import { FaRedo, FaSignInAlt } from "react-icons/fa";
import { useRouter } from "next/navigation";
import LoadingState from "@/shared/components/feedback/LoadingState";
import AlertWithAction from "@/shared/components/feedback/AlertWithAction";
import { useTrainingLevels } from "../../hooks/useTrainingLevels";
import LevelCard from "./LevelCard";

const LevelsSection: React.FC = () => {
  const router = useRouter();
  const {
    user,
    authLoading,
    levels,
    userXp,
    currentLevel,
    loading,
    error,
    refetch,
  } = useTrainingLevels();

  if (authLoading) {
    return <LoadingState />;
  }

  if (!user) {
    return (
      <AlertWithAction
        status="info"
        spacing={6}
        message="Please login to access training program"
        actionLabel="Login"
        actionIcon={<FaSignInAlt />}
        actionSize="lg"
        onAction={() => router.push("/auth")}
      />
    );
  }

  if (loading) {
    return <LoadingState text="Loading training program..." />;
  }

  if (error) {
    return (
      <AlertWithAction
        message={error}
        actionLabel="Retry"
        actionIcon={<FaRedo />}
        onAction={refetch}
      />
    );
  }

  return (
    <Box mb={16}>
      <VStack spacing={6} align="stretch" mb={8}>
        <Heading size="lg">Training Levels</Heading>
        <HStack spacing={4}>
          <Badge colorScheme="blue" fontSize="lg">
            Level {currentLevel}
          </Badge>
          <Badge colorScheme="green" fontSize="lg">
            {userXp} XP
          </Badge>
        </HStack>
      </VStack>

      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
        {levels.map((level) => (
          <LevelCard
            key={level.id}
            level={level}
            isUnlocked={level.id <= currentLevel}
            onSelect={(levelId) => router.push(`/trainings/${levelId}`)}
          />
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default LevelsSection;
