"use client";

import { CardBody, VStack, Text } from "@chakra-ui/react";
import { useAuth } from "@/features/auth/context/AuthProvider";
import useUserProfile from "../../hooks/useUserProfile";
import { buildProgressItems } from "../../lib/buildProgressItems";
import SurfaceCard from "@/shared/components/ui/SurfaceCard";
import SectionTitle from "@/shared/components/ui/SectionTitle";
import ProgressItem from "./ProgressItem";

const ProgressSection: React.FC = () => {
  const { user } = useAuth();
  const { data: profile, loading, error } = useUserProfile(user?.id);

  console.log("Profile in ProgressSection:", profile);

  if (error) {
    return <Text color="red.500">Failed to load progress data</Text>;
  }

  return (
    <SurfaceCard delay={0.1} h="full">
      <CardBody p={{ base: 5, md: 6 }}>
        <SectionTitle>Current Progress</SectionTitle>
        <VStack spacing={3} align="stretch">
          {buildProgressItems(profile).map((item) => (
            <ProgressItem key={item.label} item={item} isLoading={loading} />
          ))}
        </VStack>
      </CardBody>
    </SurfaceCard>
  );
};

export default ProgressSection;
