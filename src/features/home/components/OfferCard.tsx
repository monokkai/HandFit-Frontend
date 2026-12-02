import { Box, Heading, Text, Button } from "@chakra-ui/react";
import Link from "next/link";
import { Offer } from "../data/offers";

export default function OfferCard({ offer }: { offer: Offer }) {
  return (
    <Box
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
  );
}
