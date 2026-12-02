"use client";

import { Box, Flex, Heading, HStack, Icon, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FaUnlock, FaLock, FaBolt, FaDumbbell } from "react-icons/fa";
import { TrainingLevel } from "../../types";
import { getDifficultyColorScheme } from "../../lib/difficulty";

const MotionBox = motion(Box);

type LevelCardProps = {
  level: TrainingLevel;
  isUnlocked: boolean;
  index: number;
  onSelect: (levelId: number) => void;
};

export default function LevelCard({
  level,
  isUnlocked,
  index,
  onSelect,
}: LevelCardProps) {
  const difficultyColor = getDifficultyColorScheme(level.difficulty);

  return (
    <MotionBox
      as="button"
      textAlign="left"
      w="full"
      h="full"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.04, ease: "easeOut" }}
      onClick={() => isUnlocked && onSelect(level.id)}
      aria-disabled={!isUnlocked}
      cursor={isUnlocked ? "pointer" : "not-allowed"}
      bg={isUnlocked ? "white" : "gray.50"}
      border="1px solid"
      borderColor="gray.100"
      borderRadius="2xl"
      p={5}
      boxShadow="0 1px 2px rgba(16, 24, 40, 0.04), 0 1px 3px rgba(16, 24, 40, 0.06)"
      transitionProperty="transform, box-shadow, border-color"
      transitionDuration="0.15s"
      _hover={
        isUnlocked
          ? {
              transform: "translateY(-2px)",
              borderColor: "brand.300",
              boxShadow: "0 8px 20px rgba(16, 24, 40, 0.08)",
            }
          : undefined
      }
    >
      <Flex justify="space-between" align="center" mb={5}>
        <Flex
          boxSize="48px"
          borderRadius="xl"
          align="center"
          justify="center"
          fontSize="xl"
          fontWeight="bold"
          bg={isUnlocked ? "brand.300" : "gray.200"}
          color={isUnlocked ? "black" : "gray.500"}
        >
          {level.id}
        </Flex>
        <HStack
          spacing={1.5}
          px={2.5}
          py={1}
          borderRadius="full"
          fontSize="xs"
          fontWeight="semibold"
          bg={isUnlocked ? "green.50" : "gray.100"}
          color={isUnlocked ? "green.600" : "gray.500"}
        >
          <Icon as={isUnlocked ? FaUnlock : FaLock} boxSize={2.5} />
          <Text>{isUnlocked ? "Unlocked" : "Locked"}</Text>
        </HStack>
      </Flex>

      <Heading
        as="h3"
        fontSize="lg"
        fontWeight="semibold"
        color={isUnlocked ? "gray.900" : "gray.500"}
        mb={1}
      >
        {level.title}
      </Heading>
      <Text fontSize="sm" color="gray.500" mb={5} lineHeight="short">
        {level.description}
      </Text>

      <HStack
        spacing={4}
        pt={4}
        borderTop="1px solid"
        borderColor="gray.100"
        fontSize="sm"
        color="gray.600"
        flexWrap="wrap"
      >
        <HStack spacing={1.5}>
          <Box
            boxSize="8px"
            borderRadius="full"
            bg={`${difficultyColor}.400`}
          />
          <Text textTransform="capitalize">{level.difficulty}</Text>
        </HStack>
        <HStack spacing={1.5}>
          <Icon as={FaBolt} boxSize={3} color="purple.400" />
          <Text>{level.xp} XP</Text>
        </HStack>
        <HStack spacing={1.5}>
          <Icon as={FaDumbbell} boxSize={3} color="blue.400" />
          <Text>{level.workoutCount}</Text>
        </HStack>
      </HStack>
    </MotionBox>
  );
}
