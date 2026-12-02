import React from "react";
import { Box, Heading, Text, Button, SimpleGrid } from "@chakra-ui/react";
import Link from "next/link";

const offers = [
  {
    title: "3 months free",
    text: "New subscribers get 3 months of HandFit+ free with the first purchase.",
    button: "Shop now",
    highlighted: false,
  },
  {
    title: "1 month free",
    text: "New subscribers get 1 month of HandFit+ free, then pay $9.99 per month or $29.99 annually.",
    button: "Try it free",
    highlighted: true,
  },
  {
    title: "HandFit One",
    text: "Bundle HandFit+ with five other great services for one low monthly price.",
    button: "Try HandFit One free",
    highlighted: false,
  },
];

const PricingDemoSection: React.FC = () => {
  return (
    <Box
      mt={{ base: 8, md: 12 }}
      py={{ base: 16, md: 20 }}
      px={{ base: 4, md: 12 }}
      bg="gray.50"
      w="100vw"
      ml="calc(50% - 50vw)"
    >
      <Box maxW="6xl" mx="auto" textAlign="center">
        <Heading
          as="h2"
          fontSize={{ base: "3xl", md: "4xl" }}
          mb={3}
          color="gray.800"
          fontWeight="extrabold"
        >
          Unlock your full potential
        </Heading>
        <Text color="gray.500" fontSize="lg" mb={{ base: 10, md: 12 }}>
          Pick the offer that fits you best.
        </Text>

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} textAlign="left">
          {offers.map((offer) => (
            <Box
              key={offer.title}
              display="flex"
              flexDirection="column"
              justifyContent="space-between"
              p={8}
              bg="white"
              rounded="3xl"
              border="1px solid"
              borderColor={offer.highlighted ? "brand.300" : "gray.200"}
              boxShadow={offer.highlighted ? "md" : "none"}
            >
              <Box mb={8}>
                <Heading as="h3" size="md" mb={3} color="gray.800">
                  {offer.title}
                </Heading>
                <Text color="gray.500" lineHeight="tall">
                  {offer.text}
                </Text>
              </Box>
              <Button
                as={Link}
                href="/pricing"
                size="md"
                borderRadius={30}
                color="black"
                bg={offer.highlighted ? "brand.300" : "white"}
                border="1px solid"
                borderColor={offer.highlighted ? "brand.300" : "gray.300"}
                _hover={{
                  bg: offer.highlighted ? "brand.400" : "gray.50",
                }}
              >
                {offer.button}
              </Button>
            </Box>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
};

export default PricingDemoSection;
