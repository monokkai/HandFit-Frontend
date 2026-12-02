import { Box, Button, Flex, Heading, Text } from "@chakra-ui/react";
import Link from "next/link";

export default function JoinBanner() {
  return (
    <Flex
      mt={{ base: 16, md: 24 }}
      p={{ base: 8, md: 12 }}
      bg="gray.900"
      borderRadius="3xl"
      direction={{ base: "column", md: "row" }}
      align={{ base: "flex-start", md: "center" }}
      justify="space-between"
      gap={6}
    >
      <Box>
        <Heading
          as="h2"
          fontSize={{ base: "2xl", md: "3xl" }}
          color="white"
          mb={2}
        >
          Ready to start your journey?
        </Heading>
        <Text color="gray.400" fontSize="lg">
          Join HandFit today, the first plan is free.
        </Text>
      </Box>
      <Button
        as={Link}
        href="/auth"
        size="lg"
        bg="brand.300"
        color="black"
        borderRadius={30}
        px={8}
        flexShrink={0}
        _hover={{ bg: "brand.400" }}
      >
        Get started
      </Button>
    </Flex>
  );
}
