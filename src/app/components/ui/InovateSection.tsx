import { Button, Flex, Text, Box, Image, Heading } from "@chakra-ui/react";
import Link from "next/link";
import React from "react";

const features = [
  {
    eyebrow: "ANALYTICS",
    title: "Smart Fitness Analytics Dashboard",
    text: "Experience a revolutionary way to track your fitness journey with our intelligent analytics dashboard. Monitor workouts, progress, and achievements in real-time, making your fitness goals more achievable than ever.",
    button: "Start Training",
    href: "/trainings",
    image: "http://localhost:80/photo/macbook.png",
    alt: "MacBook with website",
    imageWidth: "100%",
    reverse: false,
  },
  {
    eyebrow: "WORKOUTS",
    title: "Personalized Workout Plans",
    text: "Get customized workout routines tailored to your fitness level and goals. Our system adapts to your progress, ensuring you're always challenged but never overwhelmed.",
    button: "View Plans",
    href: "/pricing",
    image: "http://localhost:80/photo/iphone.png",
    alt: "Workout plans interface",
    imageWidth: "45%",
    reverse: true,
  },
];

const InovateSection: React.FC = () => {
  return (
    <Box>
      {features.map((feature) => (
        <Flex
          key={feature.title}
          direction={{
            base: "column",
            md: feature.reverse ? "row-reverse" : "row",
          }}
          align="center"
          justify="space-between"
          gap={{ base: 10, md: 20 }}
          maxW="7xl"
          mx="auto"
          mb={{ base: 16, md: 28 }}
        >
          <Flex
            flex="1"
            w="full"
            maxW={{ base: "100%", md: "600px" }}
            justify="center"
            align="center"
            bg="gray.50"
            rounded="3xl"
            p={{ base: 6, md: 10 }}
          >
            <Image
              src={feature.image}
              alt={feature.alt}
              w={feature.imageWidth}
              h="auto"
              display="block"
            />
          </Flex>

          <Box flex="1" maxW={{ base: "100%", md: "480px" }}>
            <Text
              fontSize="sm"
              fontWeight="bold"
              letterSpacing="wider"
              color="brand.600"
              mb={3}
            >
              {feature.eyebrow}
            </Text>
            <Heading
              as="h2"
              fontSize={{ base: "2xl", md: "4xl" }}
              lineHeight="1.15"
              mb={5}
              color="gray.800"
              fontWeight="extrabold"
            >
              {feature.title}
            </Heading>
            <Text fontSize="lg" mb={8} lineHeight="tall" color="gray.500">
              {feature.text}
            </Text>
            <Button
              as={Link}
              href={feature.href}
              size="lg"
              bg="brand.300"
              color="black"
              borderRadius={30}
              px={8}
              _hover={{ bg: "brand.400" }}
            >
              {feature.button}
            </Button>
          </Box>
        </Flex>
      ))}
    </Box>
  );
};

export default InovateSection;
