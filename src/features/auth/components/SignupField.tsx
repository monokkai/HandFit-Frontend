"use client";

import { Box, FormControl, FormLabel, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { authItemVariants } from "../animations";

const MotionBox = motion(Box);

type SignupFieldProps = {
  id: string;
  label: string;
  error?: string;
  labelColor: string;
  errorColor: string;
  children: React.ReactNode;
};

export default function SignupField({
  id,
  label,
  error,
  labelColor,
  errorColor,
  children,
}: SignupFieldProps) {
  return (
    <MotionBox variants={authItemVariants}>
      <FormControl isInvalid={!!error}>
        <FormLabel htmlFor={id} color={labelColor}>
          {label}
        </FormLabel>
        {children}
        {error && (
          <Text color={errorColor} fontSize="sm" mt={1}>
            {error}
          </Text>
        )}
      </FormControl>
    </MotionBox>
  );
}
