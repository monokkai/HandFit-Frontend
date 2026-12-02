"use client";

import { Box, useColorModeValue } from "@chakra-ui/react";
import AboutHero from "./AboutHero";
import ValuesSection from "./ValuesSection";

export default function AboutPage() {
  const bg = useColorModeValue("white", "gray.900");

  return (
    <Box bg={bg}>
      <AboutHero />
      <ValuesSection />
    </Box>
  );
}
