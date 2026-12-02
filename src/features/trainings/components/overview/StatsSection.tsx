"use client";

import { SimpleGrid } from "@chakra-ui/react";
import { FaStar, FaTrophy, FaDumbbell } from "react-icons/fa";
import StatTile from "@/shared/components/ui/StatTile";
import { useTrainingStats } from "../../hooks/useTrainingStats";

const StatsSection: React.FC = () => {
  const { stats, loading } = useTrainingStats();

  const cards = [
    {
      icon: FaTrophy,
      color: "yellow",
      value: `${stats.totalXP} XP`,
      label: "Total Experience",
    },
    {
      icon: FaDumbbell,
      color: "blue",
      value: `${stats.totalWorkouts}`,
      label: "Workouts Completed",
    },
    {
      icon: FaStar,
      color: "purple",
      value: `Level ${stats.currentLevel}`,
      label: "Current Level",
    },
  ];

  return (
    <SimpleGrid columns={{ base: 1, sm: 3 }} spacing={{ base: 3, md: 5 }}>
      {cards.map((card, index) => (
        <StatTile
          key={card.label}
          {...card}
          index={index}
          isLoading={loading}
        />
      ))}
    </SimpleGrid>
  );
};

export default StatsSection;
