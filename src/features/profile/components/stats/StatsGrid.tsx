"use client";

import { SimpleGrid, Text } from "@chakra-ui/react";
import StatTile from "@/shared/components/ui/StatTile";
import { useProfileStats } from "../../hooks/useProfileStats";

const StatsGrid: React.FC = () => {
  const { stats, loading, error } = useProfileStats();

  if (error) {
    return <Text color="red.500">Failed to load stats</Text>;
  }

  return (
    <SimpleGrid columns={{ base: 2, md: 4 }} spacing={{ base: 3, md: 5 }}>
      {stats.map((stat, index) => (
        <StatTile
          key={stat.label}
          label={stat.label}
          value={stat.value}
          icon={stat.icon}
          color={stat.color}
          index={index}
          isLoading={loading}
        />
      ))}
    </SimpleGrid>
  );
};

export default StatsGrid;
