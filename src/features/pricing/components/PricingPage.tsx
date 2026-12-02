"use client";

import { Box, Container, SimpleGrid, Text } from "@chakra-ui/react";
import plans from "../data/plans";
import PricingHeader from "./PricingHeader";
import PlanCard from "./PlanCard";

export default function PricingPage() {
  return (
    <Box
      bg="white"
      minH="100vh"
      pt={{ base: 28, md: 36 }}
      pb={{ base: 16, md: 24 }}
    >
      <Container maxW="5xl" px={{ base: 4, md: 8 }}>
        <PricingHeader />

        <SimpleGrid
          columns={{ base: 1, md: 2 }}
          spacing={6}
          alignItems="stretch"
        >
          {plans.map((plan, index) => (
            <PlanCard key={plan.id} plan={plan} index={index} />
          ))}
        </SimpleGrid>

        <Text textAlign="center" fontSize="sm" color="gray.400" mt={10}>
          Prices include VAT. You can switch or cancel your plan at any time.
        </Text>
      </Container>
    </Box>
  );
}
