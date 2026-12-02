"use client";

import { CardBody, Heading, VStack, Text } from "@chakra-ui/react";
import { useAuth } from "@/features/auth/context/AuthProvider";
import useUserProfile from "../../hooks/useUserProfile";
import { buildProgressItems } from "../../lib/buildProgressItems";
import ProfileCard from "../ProfileCard";
import ProgressItem from "./ProgressItem";

const ProgressSection: React.FC = () => {
  const { user } = useAuth();
  const { data: profile, loading, error } = useUserProfile(user?.id);

  console.log("Profile in ProgressSection:", profile);

  if (error) {
    return <Text color="red.500">Failed to load progress data</Text>;
  }

  return (
    <ProfileCard>
      <CardBody>
        <Heading size="lg" mb={6} fontWeight="semibold" letterSpacing="-0.5px">
          Current Progress
        </Heading>
        <VStack spacing={6} align="stretch">
          {buildProgressItems(profile).map((item) => (
            <ProgressItem key={item.label} item={item} isLoading={loading} />
          ))}
        </VStack>
      </CardBody>
    </ProfileCard>
  );
};

export default ProgressSection;
