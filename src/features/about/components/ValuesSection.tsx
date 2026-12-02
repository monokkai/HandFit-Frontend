import {
  Container,
  VStack,
  Heading,
  Text,
  SimpleGrid,
  Box,
} from "@chakra-ui/react";
import values from "../data/values";
import ValueCard from "./ValueCard";
import JoinBanner from "./JoinBanner";

export default function ValuesSection() {
  return (
    <Box bg="white" py={{ base: 16, md: 28 }}>
      <Container maxW="container.xl" px={{ base: 4, md: 8 }}>
        <VStack spacing={4} textAlign="center" mb={{ base: 10, md: 16 }}>
          <Text
            fontSize="sm"
            fontWeight="extrabold"
            letterSpacing="wider"
            color="gray.500"
          >
            WHAT WE STAND FOR
          </Text>
          <Heading
            as="h2"
            fontSize={{ base: "3xl", md: "4xl" }}
            fontWeight="extrabold"
            color="gray.800"
          >
            Our core values
          </Heading>
          <Text color="gray.500" fontSize="lg" maxW="2xl">
            These principles guide everything we do at HandFit+
          </Text>
        </VStack>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
          {values.map((value, index) => (
            <ValueCard
              key={value.title}
              icon={value.icon}
              title={value.title}
              description={value.description}
              index={index}
            />
          ))}
        </SimpleGrid>

        <JoinBanner />
      </Container>
    </Box>
  );
}
