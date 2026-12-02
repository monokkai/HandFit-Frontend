"use client";

import { Box, Container, Spinner, VStack } from "@chakra-ui/react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { useRequireAuth } from "@/features/auth/hooks/useRequireAuth";
import TrainingHero from "./TrainingHero";
import StatsSection from "./StatsSection";
import LevelsSection from "./LevelsSection";

const pageBg = "gray.50";
const mainProps = { bg: pageBg };

const TrainingsPage = () => {
  const { user, isLoading } = useRequireAuth();

  if (isLoading || !user) {
    return (
      <DashboardLayout bg={pageBg} mainProps={mainProps}>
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
    <DashboardLayout bg={pageBg} mainProps={mainProps}>
      <Box minH="100vh" bg={pageBg} pt={{ base: 20, md: 24 }} pb={16}>
        <Container maxW="6xl" px={{ base: 4, md: 6 }}>
          <VStack spacing={{ base: 4, md: 6 }} align="stretch">
            <TrainingHero />
            <StatsSection />
            <LevelsSection />
          </VStack>
        </Container>
      </Box>
    </DashboardLayout>
  );
};

export default TrainingsPage;
