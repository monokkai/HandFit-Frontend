"use client";

import { SimpleGrid, Spinner } from "@chakra-ui/react";
import { FaStar, FaTrophy, FaDumbbell } from "react-icons/fa";
import { useTrainingStats } from "../../hooks/useTrainingStats";
import TrainingStatCard from "./TrainingStatCard";

const StatsSection: React.FC = () => {
  const { stats, loading } = useTrainingStats();
  const spinner = <Spinner size="sm" />;

  const cards = [
    {
      icon: FaTrophy,
      color: "yellow.400",
      value: loading ? spinner : `${stats.totalXP} XP`,
      label: "Total Experience",
    },
    {
      icon: FaDumbbell,
      color: "blue.400",
      value: loading ? spinner : `${stats.totalWorkouts}`,
      label: "Workouts Completed",
    },
    {
      icon: FaStar,
      color: "purple.400",
      value: loading ? spinner : `Level ${stats.currentLevel}`,
      label: "Current Level",
    },
  ];

  return (
    <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8} mb={12}>
      {cards.map((card, index) => (
        <TrainingStatCard key={card.label} {...card} index={index} />
      ))}
    </SimpleGrid>
  );
};

export default StatsSection;
