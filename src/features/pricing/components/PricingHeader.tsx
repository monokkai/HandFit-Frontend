import { Box, Heading, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

export default function PricingHeader() {
  return (
    <MotionBox
      textAlign="center"
      mb={{ base: 12, md: 16 }}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <Text
        fontSize="sm"
        fontWeight="extrabold"
        color="gray.500"
        letterSpacing="wider"
        mb={4}
      >
        PRICING
      </Text>
      <Heading
        as="h1"
        fontSize={{ base: "4xl", md: "5xl" }}
        fontWeight="extrabold"
        color="gray.800"
        mb={4}
      >
        Choose your plan
      </Heading>
      <Text
        fontSize={{ base: "md", md: "lg" }}
        color="gray.500"
        maxW="xl"
        mx="auto"
      >
        Start for free and upgrade when you&apos;re ready. Cancel anytime.
      </Text>
    </MotionBox>
  );
}
