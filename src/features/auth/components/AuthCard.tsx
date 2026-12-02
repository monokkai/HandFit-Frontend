"use client";

import { Box } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { authItemVariants } from "../animations";

const MotionBox = motion(Box);

type AuthCardProps = {
  boxShadow: string;
  borderColor: string;
  children: React.ReactNode;
};

export default function AuthCard({
  boxShadow,
  borderColor,
  children,
}: AuthCardProps) {
  return (
    <MotionBox
      variants={authItemVariants}
      py={{ base: "6", sm: "8" }}
      px={{ base: "6", sm: "10" }}
      bg="white"
      boxShadow={boxShadow}
      borderRadius="xl"
      borderWidth="1px"
      borderColor={borderColor}
    >
      {children}
    </MotionBox>
  );
}
