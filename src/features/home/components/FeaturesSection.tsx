"use client";

import { Box, Flex, HStack, Text, VStack } from "@chakra-ui/react";
import features from "../data/features";
import FeatureRow from "./FeatureRow";
import OffersSection from "./OffersSection";

const FeaturesSection: React.FC = () => {
  return (
    <Box
      id="features-section"
      py={{ base: 16, md: 24 }}
      px={{ base: 4, md: 8 }}
    >
      <Flex justify="center" mb={{ base: 8, md: 12 }}>
        <HStack
          as="h2"
          spacing={2}
          px={4}
          py={2}
          borderRadius="full"
          border="1px solid"
          borderColor="gray.200"
          bg="white"
          boxShadow="0 1px 2px rgba(16, 24, 40, 0.05)"
        >
          <Box boxSize="8px" borderRadius="full" bg="brand.400" />
          <Text
            fontSize="xs"
            fontWeight="bold"
            letterSpacing="widest"
            color="gray.700"
          >
            INNOVATIVE FITNESS FEATURES
          </Text>
        </HStack>
      </Flex>

      <VStack spacing={{ base: 6, md: 8 }} align="stretch">
        {features.map((feature, index) => (
          <FeatureRow key={feature.title} feature={feature} index={index} />
        ))}
      </VStack>

      <OffersSection />
    </Box>
  );
};

export default FeaturesSection;
