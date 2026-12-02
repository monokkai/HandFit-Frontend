"use client";

import { Box } from "@chakra-ui/react";
import Hero from "./components/layout/Hero";
import DemoSection from "./components/DemoSection";
import FAQSection from "./components/FAQSection";

export default function Home() {
  return (
    <Box bg="white" position="relative" minH="100vh">
      <Hero />
      <DemoSection />
      <FAQSection />
    </Box>
  );
}
