"use client";

import {
  CardBody,
  Heading,
  SimpleGrid,
  Text,
  Skeleton,
} from "@chakra-ui/react";
import { useTrainingSettings } from "../../hooks/useTrainingSettings";
import ProfileCard from "../ProfileCard";
import SettingItem from "./SettingItem";

const TrainingSettings: React.FC = () => {
  const { settings, loading, error } = useTrainingSettings();

  if (error) {
    return <Text color="red.500">{error}</Text>;
  }

  return (
    <ProfileCard>
      <CardBody>
        <Heading
          size="lg"
          color="black"
          mb={6}
          fontWeight="semibold"
          letterSpacing="-0.5px"
        >
          Training Settings
        </Heading>

        {loading ? (
          <Skeleton height="160px" borderRadius="lg" />
        ) : (
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
            {settings.map((item) => (
              <SettingItem key={item.label} item={item} />
            ))}
          </SimpleGrid>
        )}
      </CardBody>
    </ProfileCard>
  );
};

export default TrainingSettings;
