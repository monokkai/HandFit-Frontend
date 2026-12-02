"use client";

import {
  Box,
  Heading,
  useColorModeValue,
  Flex,
  Stack,
  Text,
} from "@chakra-ui/react";
import FooterNavLink from "./FooterNavLink";
import FooterSocialLinks from "./FooterSocialLinks";

export default function Footer() {
  const bg = useColorModeValue("gray.50", "gray.900");
  const color = useColorModeValue("gray.600", "gray.300");
  const borderColor = useColorModeValue("gray.200", "gray.700");

  return (
    <Box
      as="footer"
      bg={bg}
      py={{ base: 8, md: 12 }}
      mt={20}
      borderTop="1px solid"
      borderColor={borderColor}
    >
      <Flex
        direction={{ base: "column", md: "row" }}
        justify="space-between"
        align="center"
        maxW="container.xl"
        mx="auto"
        px={{ base: 6, md: 12 }}
        gap={{ base: 6, md: 0 }}
      >
        <Box textAlign={{ base: "center", md: "left" }}>
          <Heading as="h4" size="md" fontWeight="bold" color={color}>
            © {new Date().getFullYear()} HandFit
          </Heading>
          <Text fontSize="sm" mt={1} color={color}>
            All rights reserved.
          </Text>
        </Box>

        <Stack
          direction={{ base: "column", md: "row" }}
          spacing={{ base: 4, md: 8 }}
          align="center"
        >
          <FooterNavLink href="/about-us" color={color}>
            About
          </FooterNavLink>
          <FooterNavLink href="/pricing" color={color}>
            Pricing
          </FooterNavLink>
        </Stack>

        <FooterSocialLinks color={color} />
      </Flex>
    </Box>
  );
}
