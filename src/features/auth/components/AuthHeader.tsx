"use client";

import { Heading, Stack, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { authItemVariants } from "../animations";

const MotionStack = motion(Stack);

type AuthHeaderProps = {
  title: string;
  subtitle: string;
  headingColor: string;
  subtitleColor: string;
};

export default function AuthHeader({
  title,
  subtitle,
  headingColor,
  subtitleColor,
}: AuthHeaderProps) {
  return (
    <MotionStack spacing="6" variants={authItemVariants}>
      <Stack spacing={{ base: "2", md: "3" }} textAlign="center">
        <Heading size={{ base: "xl", md: "2xl" }} color={headingColor}>
          {title}
        </Heading>
        <Text color={subtitleColor}>{subtitle}</Text>
      </Stack>
    </MotionStack>
  );
}
