"use client";

import { Box, Container, Grid, GridItem, VStack } from "@chakra-ui/react";
import DashboardLayout from "@/layouts/DashboardLayout";
import LoadingSpinner from "@/shared/components/ui/LoadingSpinner";
import { useRequireAuth } from "@/features/auth/hooks/useRequireAuth";
import ProfileHeader from "./header/ProfileHeader";
import StatsGrid from "./stats/StatsGrid";
import ProgressSection from "./progress/ProgressSection";
import TrainingSettings from "./settings/TrainingSettings";

const pageBg = "gray.50";

const ProfilePage: React.FC = () => {
  const { user, isLoading } = useRequireAuth();

  if (isLoading) {
    return (
      <DashboardLayout bg={pageBg} mainProps={{ bg: pageBg }}>
        <LoadingSpinner />
      </DashboardLayout>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <DashboardLayout bg={pageBg} mainProps={{ bg: pageBg }}>
      <Box minH="100vh" bg={pageBg} pt={{ base: 20, md: 24 }} pb={16}>
        <Container maxW="6xl" px={{ base: 4, md: 6 }}>
          <VStack spacing={{ base: 4, md: 6 }} align="stretch">
            <ProfileHeader />
            <StatsGrid />
            <Grid
              templateColumns={{ base: "1fr", lg: "3fr 2fr" }}
              gap={{ base: 4, md: 6 }}
            >
              <GridItem>
                <ProgressSection />
              </GridItem>
              <GridItem>
                <TrainingSettings />
              </GridItem>
            </Grid>
          </VStack>
        </Container>
      </Box>
    </DashboardLayout>
  );
};

export default ProfilePage;
