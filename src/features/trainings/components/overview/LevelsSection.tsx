"use client";

import { Box, Flex, Heading, HStack, SimpleGrid, Text } from "@chakra-ui/react";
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
    <Box>
      <Flex
        direction={{ base: "column", sm: "row" }}
        justify="space-between"
        align={{ base: "flex-start", sm: "center" }}
        gap={3}
        mb={5}
      >
        <Heading
          as="h2"
          fontSize="xl"
          fontWeight="semibold"
          color="gray.900"
          letterSpacing="-0.01em"
        >
          Training Levels
        </Heading>
        <HStack spacing={2}>
          <Text
            px={3}
            py={1}
            borderRadius="full"
            bg="gray.900"
            color="white"
            fontSize="sm"
            fontWeight="semibold"
          >
            Level {currentLevel}
          </Text>
          <Text
            px={3}
            py={1}
            borderRadius="full"
            bg="brand.300"
            color="black"
            fontSize="sm"
            fontWeight="semibold"
          >
            {userXp} XP
          </Text>
        </HStack>
      </Flex>

      <SimpleGrid
        columns={{ base: 1, sm: 2, lg: 3 }}
        spacing={{ base: 3, md: 5 }}
      >
        {levels.map((level, index) => (
          <LevelCard
            key={level.id}
            level={level}
            index={index}
            isUnlocked={level.id <= currentLevel}
            onSelect={(levelId) => router.push(`/trainings/${levelId}`)}
          />
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default LevelsSection;
