"use client";

import {
  Badge,
  Card,
  CardBody,
  Heading,
  HStack,
  Icon,
  Text,
  VStack,
} from "@chakra-ui/react";
import { FaDumbbell } from "react-icons/fa";
import { motion } from "framer-motion";
import { IWorkout } from "../../types";
import { getDifficultyColorScheme } from "../../lib/difficulty";

const MotionCard = motion.create(Card);

type WorkoutState = "completed" | "current" | "idle";

const stateStyles: Record<
  WorkoutState,
  {
    bg: string;
    borderColor: string;
    animateBorder: string;
    animateBg: string;
    iconColor: string;
    titleColor: string;
  }
> = {
  completed: {
    bg: "green.50",
    borderColor: "green.300",
    animateBorder: "#68D391",
    animateBg: "#F0FFF4",
    iconColor: "green.600",
    titleColor: "green.700",
  },
  current: {
    bg: "blue.50",
    borderColor: "blue.300",
    animateBorder: "#63B3ED",
    animateBg: "#EBF8FF",
    iconColor: "blue.600",
    titleColor: "blue.700",
  },
  idle: {
    bg: "white",
    borderColor: "gray.200",
    animateBorder: "#E2E8F0",
    animateBg: "#FFFFFF",
    iconColor: "blue.500",
    titleColor: "gray.800",
  },
};

type WorkoutCardProps = {
  workout: IWorkout;
  isCompleted: boolean;
  isCurrent: boolean;
  onClick: () => void;
};

export default function WorkoutCard({
  workout,
  isCompleted,
  isCurrent,
  onClick,
}: WorkoutCardProps) {
  const styles =
    stateStyles[isCompleted ? "completed" : isCurrent ? "current" : "idle"];

  return (
    <MotionCard
      bg={styles.bg}
      borderRadius="xl"
      border="2px solid"
      borderColor={styles.borderColor}
      style={{
        boxShadow:
          "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
      }}
      cursor="pointer"
      onClick={onClick}
      whileHover={{
        boxShadow:
          "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      }}
      whileTap={{ scale: 0.98 }}
      animate={{
        borderColor: styles.animateBorder,
        backgroundColor: styles.animateBg,
      }}
      transition={{ duration: 0.2 }}
    >
      <CardBody p={4}>
        <VStack spacing={3} align="start">
          <HStack>
            <Icon as={FaDumbbell} color={styles.iconColor} />
            <Heading size="sm" color={styles.titleColor}>
              {workout.title}
            </Heading>
            {isCompleted && <Text color="green.500">✓</Text>}
          </HStack>
          <Text color="gray.600" fontSize="sm" noOfLines={2}>
            {workout.description}
          </Text>
          <HStack spacing={2}>
            <Badge
              colorScheme={getDifficultyColorScheme(workout.difficulty)}
              fontSize="xs"
            >
              {workout.difficulty}
            </Badge>
            <Badge colorScheme="blue" fontSize="xs">
              {workout.duration}s
            </Badge>
          </HStack>
        </VStack>
      </CardBody>
    </MotionCard>
  );
}
