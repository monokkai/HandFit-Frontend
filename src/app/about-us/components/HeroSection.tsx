import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  Flex,
  Button,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import Link from "next/link";

const MotionVStack = motion(VStack);

export default function HeroSection() {
  return (
    <Box
      position="relative"
      minH={{ base: "80vh", md: "90vh" }}
      display="flex"
      alignItems="center"
      justifyContent="center"
      overflow="hidden"
      bg="gray.900"
    >
      <Box
        as="video"
        autoPlay
        loop
        muted
        playsInline
        position="absolute"
        inset={0}
        w="full"
        h="full"
        objectFit="cover"
        onError={(e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
          console.error("Error loading video:", e);
        }}
      >
        <source
          src="http://localhost:80/media/about_run.mp4"
          type="video/mp4"
        />
      </Box>
      <Box
        position="absolute"
        inset={0}
        bgGradient="linear(to-b, blackAlpha.600, blackAlpha.700)"
      />

      <Container
        maxW="container.lg"
        position="relative"
        zIndex={1}
        px={{ base: 4, md: 8 }}
      >
        <MotionVStack
          spacing={6}
          textAlign="center"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <Text
            fontSize="sm"
            fontWeight="bold"
            letterSpacing="widest"
            color="brand.300"
          >
            ABOUT US
          </Text>
          <Heading
            as="h1"
            fontSize={{ base: "4xl", md: "6xl" }}
            fontWeight="extrabold"
            lineHeight="1.1"
            maxW="3xl"
            color="white"
          >
            Fitness made simple with{" "}
            <Box as="span" color="brand.300">
              HandFit
            </Box>
          </Heading>
          <Text fontSize={{ base: "lg", md: "xl" }} maxW="2xl" color="gray.200">
            We&apos;re building AI-powered workout plans and smart progress
            tracking to make fitness accessible, enjoyable and effective for
            everyone.
          </Text>
          <Flex
            gap={3}
            pt={2}
            direction={{ base: "column", sm: "row" }}
            w={{ base: "full", sm: "auto" }}
          >
            <Button
              as={Link}
              href="/auth"
              size="lg"
              bg="brand.300"
              color="black"
              borderRadius={30}
              px={8}
              _hover={{ bg: "brand.400" }}
            >
              Start Training
            </Button>
            <Button
              as={Link}
              href="/pricing"
              size="lg"
              variant="outline"
              color="white"
              borderColor="whiteAlpha.600"
              borderRadius={30}
              px={8}
              _hover={{ bg: "white", color: "black", borderColor: "white" }}
            >
              View Plans
            </Button>
          </Flex>
        </MotionVStack>
      </Container>
    </Box>
  );
}
