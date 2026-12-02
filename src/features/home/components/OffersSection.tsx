import { Box, Heading, Text, SimpleGrid } from "@chakra-ui/react";
import offers from "../data/offers";
import OfferCard from "./OfferCard";

export default function OffersSection() {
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
            <OfferCard key={offer.title} offer={offer} />
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
}
