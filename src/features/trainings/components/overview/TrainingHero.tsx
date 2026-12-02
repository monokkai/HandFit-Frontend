"use client";

import { Box, Heading, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

const TrainingHero: React.FC = () => {
  return (
    <MotionBox
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      position="relative"
      overflow="hidden"
      borderRadius="2xl"
      bg="gray.900"
      bgImage="radial-gradient(circle at 90% 10%, rgba(170, 255, 3, 0.35), transparent 45%), radial-gradient(circle at 0% 120%, rgba(170, 255, 3, 0.2), transparent 40%)"
      px={{ base: 6, md: 10 }}
      py={{ base: 8, md: 12 }}
    >
      <Heading
        as="h1"
        fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
        fontWeight="bold"
        color="white"
        letterSpacing="-0.02em"
        lineHeight="1.1"
        mb={4}
      >
        Your Training{" "}
        <Box as="span" color="brand.300">
          Journey
        </Box>
      </Heading>
      <Text
        fontSize={{ base: "md", md: "lg" }}
        color="gray.300"
        maxW="2xl"
        lineHeight="tall"
      >
        Follow your personalized training plan and reach new heights. Every
        workout brings you closer to your goal!
      </Text>
    </MotionBox>
  );
};

export default TrainingHero;
