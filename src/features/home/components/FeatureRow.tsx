"use client";

import {
  Box,
  Button,
  Flex,
  Heading,
  HStack,
  Image,
  Text,
} from "@chakra-ui/react";
import { ArrowForwardIcon } from "@chakra-ui/icons";
import { motion } from "framer-motion";
import Link from "next/link";
import { Feature } from "../data/features";

const MotionFlex = motion(Flex);

type FeatureRowProps = {
  feature: Feature;
  index: number;
};

const themes = {
  dark: {
    cardBg: "gray.900",
    cardBorder: "gray.900",
    title: "white",
    text: "gray.400",
    eyebrowBg: "whiteAlpha.100",
    eyebrowColor: "brand.300",
    numberColor: "whiteAlpha.500",
    buttonBg: "brand.300",
    buttonColor: "black",
    buttonHover: "brand.400",
  },
  light: {
    cardBg: "gray.50",
    cardBorder: "gray.100",
    title: "gray.900",
    text: "gray.500",
    eyebrowBg: "brand.50",
    eyebrowColor: "brand.700",
    numberColor: "gray.400",
    buttonBg: "gray.900",
    buttonColor: "white",
    buttonHover: "gray.700",
  },
};

export default function FeatureRow({ feature, index }: FeatureRowProps) {
  const theme = index % 2 === 0 ? themes.dark : themes.light;
  const number = String(index + 1).padStart(2, "0");

  return (
    <MotionFlex
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      direction={{
        base: "column",
        md: feature.reverse ? "row-reverse" : "row",
      }}
      align="center"
      gap={{ base: 8, md: 12, lg: 16 }}
      w="full"
      maxW="6xl"
      mx="auto"
      minH={{ md: "440px" }}
      p={{ base: 5, md: 8, lg: 10 }}
      bg={theme.cardBg}
      border="1px solid"
      borderColor={theme.cardBorder}
      borderRadius="3xl"
      overflow="hidden"
    >
      <Flex
        flex="1 1 0"
        w="full"
        minW={0}
        h={{ base: "240px", md: "360px" }}
        justify="center"
        align="center"
      >
        <Image
          src={feature.image}
          alt={feature.alt}
          maxW="100%"
          maxH="100%"
          objectFit="contain"
          display="block"
          filter="drop-shadow(0 20px 30px rgba(0, 0, 0, 0.25))"
        />
      </Flex>

      <Box flex="1 1 0" w="full" minW={0}>
        <HStack spacing={3} mb={5}>
          <Text
            fontSize="sm"
            fontWeight="bold"
            color={theme.numberColor}
            fontFamily="mono"
          >
            {number}
          </Text>
          <Text
            px={3}
            py={1}
            borderRadius="full"
            bg={theme.eyebrowBg}
            color={theme.eyebrowColor}
            fontSize="xs"
            fontWeight="bold"
            letterSpacing="wider"
          >
            {feature.eyebrow}
          </Text>
        </HStack>
        <Heading
          as="h3"
          fontSize={{ base: "2xl", md: "4xl" }}
          lineHeight="1.15"
          letterSpacing="-0.02em"
          mb={5}
          color={theme.title}
          fontWeight="extrabold"
        >
          {feature.title}
        </Heading>
        <Text
          fontSize={{ base: "md", md: "lg" }}
          mb={8}
          lineHeight="tall"
          color={theme.text}
        >
          {feature.text}
        </Text>
        <Button
          as={Link}
          href={feature.href}
          size="lg"
          bg={theme.buttonBg}
          color={theme.buttonColor}
          borderRadius="full"
          px={7}
          rightIcon={<ArrowForwardIcon />}
          _hover={{ bg: theme.buttonHover, transform: "translateX(2px)" }}
          transition="background-color 0.15s, transform 0.15s"
        >
          {feature.button}
        </Button>
      </Box>
    </MotionFlex>
  );
}
