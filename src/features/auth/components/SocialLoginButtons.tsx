"use client";

import { Box, Button, Divider, Flex, Stack, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FaGithub, FaGoogle } from "react-icons/fa";
import { authItemVariants } from "../animations";

const MotionBox = motion(Box);

const providers = [
  { label: "Google", icon: <FaGoogle /> },
  { label: "GitHub", icon: <FaGithub /> },
];

type SocialLoginButtonsProps = {
  dividerTextColor: string;
  buttonColor: string;
  buttonHover: Record<string, string>;
};

export default function SocialLoginButtons({
  dividerTextColor,
  buttonColor,
  buttonHover,
}: SocialLoginButtonsProps) {
  return (
    <Stack spacing="6" mt="8">
      <Stack spacing="3">
        <Flex align="center" gap={4}>
          <Divider flex="1" />
          <Text color={dividerTextColor} fontSize="sm" whiteSpace="nowrap">
            OR CONTINUE WITH
          </Text>
          <Divider flex="1" />
        </Flex>
      </Stack>

      <Flex gap="4">
        {providers.map(({ label, icon }) => (
          <MotionBox
            key={label}
            variants={authItemVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            flex="1"
          >
            <Button
              w="full"
              variant="outline"
              leftIcon={icon}
              size="lg"
              borderRadius="xl"
              color={buttonColor}
              _hover={buttonHover}
            >
              {label}
            </Button>
          </MotionBox>
        ))}
      </Flex>
    </Stack>
  );
}
