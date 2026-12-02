"use client";

import { Box } from "@chakra-ui/react";
import HeroSection from "./HeroSection";
import FeaturesSection from "./FeaturesSection";
import FAQSection from "./FAQSection";

export default function HomePage() {
  return (
    <Box bg="white" position="relative" minH="100vh">
      <HeroSection />
      <FeaturesSection />
      <FAQSection />
    </Box>
  );
}
