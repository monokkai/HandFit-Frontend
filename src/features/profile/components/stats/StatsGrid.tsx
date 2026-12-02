"use client";

import { SimpleGrid, Text } from "@chakra-ui/react";
import { useProfileStats } from "../../hooks/useProfileStats";
import StatCard from "./StatCard";

const StatsGrid: React.FC = () => {
  const { stats, loading, error } = useProfileStats();

  if (error) {
    return <Text color="red.500">Failed to load stats</Text>;
  }

  return (
    <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} spacing={6}>
      {stats.map((stat, index) => (
        <StatCard
          key={stat.label}
          stat={stat}
          index={index}
          isLoading={loading}
        />
      ))}
    </SimpleGrid>
  );
};

export default StatsGrid;
