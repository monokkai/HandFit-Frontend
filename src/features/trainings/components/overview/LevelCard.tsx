"use client";

import {
  Badge,
  Box,
  Card,
  CardBody,
  Heading,
  HStack,
  Icon,
  Text,
  VStack,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FaUnlock, FaDumbbell } from "react-icons/fa";
import { TrainingLevel } from "../../types";
import { getDifficultyColorScheme } from "../../lib/difficulty";

const MotionCard = motion.create(Card);

type LevelCardProps = {
  level: TrainingLevel;
  isUnlocked: boolean;
  onSelect: (levelId: number) => void;
};

export default function LevelCard({
  level,
  isUnlocked,
  onSelect,
}: LevelCardProps) {
  return (
    <MotionCard
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      bg="white"
      borderRadius="2xl"
      boxShadow="xl"
      border="2px solid"
      borderColor={isUnlocked ? "green.200" : "gray.200"}
      cursor={isUnlocked ? "pointer" : "not-allowed"}
      onClick={() => isUnlocked && onSelect(level.id)}
      _hover={
        isUnlocked ? { transform: "translateY(-4px)", shadow: "2xl" } : {}
      }
      opacity={isUnlocked ? 1 : 0.6}
    >
      <CardBody p={6}>
        <VStack spacing={4} align="center">
          <Box
            w="80px"
            h="80px"
            borderRadius="full"
            bg={isUnlocked ? "blue.500" : "gray.400"}
            display="flex"
            alignItems="center"
            justifyContent="center"
            color="white"
            fontSize="2xl"
            fontWeight="bold"
          >
            {level.id}
          </Box>

          <VStack spacing={2} align="center">
            <Heading size="md" color={isUnlocked ? "blue.600" : "gray.500"}>
              {level.title}
            </Heading>
            <Text color="gray.600" textAlign="center" fontSize="sm">
              {level.description}
            </Text>
          </VStack>

          <HStack spacing={2}>
            <Badge colorScheme={getDifficultyColorScheme(level.difficulty)}>
              {level.difficulty}
            </Badge>
            <Badge colorScheme="purple">{level.xp} XP</Badge>
            <Badge colorScheme="blue">{level.workoutCount} 💪</Badge>
          </HStack>

          <Badge
            colorScheme={isUnlocked ? "green" : "gray"}
            fontSize="sm"
            px={3}
            py={1}
            borderRadius="full"
          >
            <Icon as={isUnlocked ? FaUnlock : FaDumbbell} mr={1} />
            {isUnlocked ? "Unlocked" : "Locked"}
          </Badge>
        </VStack>
      </CardBody>
    </MotionCard>
  );
}
