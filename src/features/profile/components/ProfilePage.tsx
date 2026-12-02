"use client";

import { Box, Container, VStack } from "@chakra-ui/react";
import DashboardLayout from "@/layouts/DashboardLayout";
import LoadingSpinner from "@/shared/components/ui/LoadingSpinner";
import { useRequireAuth } from "@/features/auth/hooks/useRequireAuth";
import ProfileHeader from "./header/ProfileHeader";
import StatsGrid from "./stats/StatsGrid";
import ProgressSection from "./progress/ProgressSection";
import TrainingSettings from "./settings/TrainingSettings";

const ProfilePage: React.FC = () => {
  const { user, isLoading } = useRequireAuth();

  if (isLoading) {
    return (
      <DashboardLayout bg="white" mainProps={{ bg: "white" }}>
        <LoadingSpinner />
      </DashboardLayout>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <DashboardLayout bg="white" mainProps={{ bg: "white" }}>
      <Box minH="100vh" bg="white" pt={20}>
        <Container maxW="container.xl">
          <VStack spacing={8} align="stretch">
            <ProfileHeader />
            <StatsGrid />
            <ProgressSection />
            <TrainingSettings />
          </VStack>
        </Container>
      </Box>
    </DashboardLayout>
  );
};

export default ProfilePage;
