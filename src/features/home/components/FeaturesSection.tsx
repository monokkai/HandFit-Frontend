"use client";

import { Box, Heading } from "@chakra-ui/react";
import features from "../data/features";
import FeatureRow from "./FeatureRow";
import OffersSection from "./OffersSection";

const FeaturesSection: React.FC = () => {
  return (
    <Box
      id="features-section"
      py={{ base: 16, md: 24 }}
      px={{ base: 6, md: 12 }}
    >
      <Heading
        as="h5"
        size="sm"
        mb={6}
        color="gray.500"
        fontWeight="extrabold"
        textAlign="center"
      >
        INNOVATIVE FITNESS FEATURES
      </Heading>
      <Box>
        {features.map((feature) => (
          <FeatureRow key={feature.title} feature={feature} />
        ))}
      </Box>
      <OffersSection />
    </Box>
  );
};

export default FeaturesSection;
