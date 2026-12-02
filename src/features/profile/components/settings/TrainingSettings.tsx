"use client";

import { CardBody, SimpleGrid, Text, Skeleton } from "@chakra-ui/react";
import { useTrainingSettings } from "../../hooks/useTrainingSettings";
import SurfaceCard from "@/shared/components/ui/SurfaceCard";
import SectionTitle from "@/shared/components/ui/SectionTitle";
import SettingItem from "./SettingItem";

const TrainingSettings: React.FC = () => {
  const { settings, loading, error } = useTrainingSettings();

  if (error) {
    return <Text color="red.500">{error}</Text>;
  }

  return (
    <SurfaceCard delay={0.15} h="full">
      <CardBody p={{ base: 5, md: 6 }}>
        <SectionTitle>Training Settings</SectionTitle>

        {loading ? (
          <SimpleGrid columns={{ base: 1, sm: 2, lg: 1 }} spacing={3}>
            {settings.map((item) => (
              <Skeleton key={item.label} h="72px" borderRadius="xl" />
            ))}
          </SimpleGrid>
        ) : (
          <SimpleGrid columns={{ base: 1, sm: 2, lg: 1 }} spacing={3}>
            {settings.map((item) => (
              <SettingItem key={item.label} item={item} />
            ))}
          </SimpleGrid>
        )}
      </CardBody>
    </SurfaceCard>
  );
};

export default TrainingSettings;
