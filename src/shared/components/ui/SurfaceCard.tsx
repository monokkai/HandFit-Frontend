"use client";

import { Card } from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionCard = motion(Card);

export default function ProfileCard({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MotionCard
      bg="white"
      color="black"
      boxShadow="lg"
      borderRadius="2xl"
      p={{ base: 4, md: 6 }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {children}
    </MotionCard>
  );
}
