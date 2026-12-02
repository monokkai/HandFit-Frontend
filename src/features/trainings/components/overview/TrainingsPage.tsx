"use client";

import { Box, Container, Spinner } from "@chakra-ui/react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { useRequireAuth } from "@/features/auth/hooks/useRequireAuth";
import TrainingHero from "./TrainingHero";
import StatsSection from "./StatsSection";
import LevelsSection from "./LevelsSection";

const mainProps = { className: "bg-white text-white" };

const TrainingsPage = () => {
  const { user, isLoading } = useRequireAuth();

  if (isLoading || !user) {
    return (
      <DashboardLayout mainProps={mainProps}>
        <Box
          as="main"
          minH="100vh"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Spinner size="xl" />
        </Box>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout mainProps={mainProps}>
      <Box as="main" minH="100vh" bg="gray.50">
        <Container maxW="container.xl" py={10}>
          <TrainingHero />
          <StatsSection />
          <LevelsSection />
        </Container>
      </Box>
    </DashboardLayout>
  );
};

export default TrainingsPage;
