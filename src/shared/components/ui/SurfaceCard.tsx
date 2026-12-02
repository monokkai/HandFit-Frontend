"use client";

import { Card, CardProps } from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionCard = motion(Card);

type SurfaceCardProps = {
  children: React.ReactNode;
  delay?: number;
} & Pick<CardProps, "h" | "overflow">;

export default function SurfaceCard({
  children,
  delay = 0,
  ...props
}: SurfaceCardProps) {
  return (
    <MotionCard
      bg="white"
      color="gray.800"
      border="1px solid"
      borderColor="gray.100"
      boxShadow="0 1px 2px rgba(16, 24, 40, 0.04), 0 1px 3px rgba(16, 24, 40, 0.06)"
      borderRadius="2xl"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay, ease: "easeOut" }}
      {...props}
    >
      {children}
    </MotionCard>
  );
}
