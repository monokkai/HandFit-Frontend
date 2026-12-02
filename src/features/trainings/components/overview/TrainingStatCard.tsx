"use client";

import { Card, CardBody, Icon, Stack, Text, VStack } from "@chakra-ui/react";
import { motion, useReducedMotion } from "framer-motion";
import { IconType } from "react-icons";

const MotionCard = motion.create(Card);

type TrainingStatCardProps = {
  icon: IconType;
  color: string;
  value: React.ReactNode;
  label: string;
  index: number;
};

export default function TrainingStatCard({
  icon,
  color,
  value,
  label,
  index,
}: TrainingStatCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionCard
      initial={shouldReduceMotion ? {} : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      bg="white"
      borderRadius="lg"
      boxShadow="base"
      whileHover={shouldReduceMotion ? {} : { y: -2 }}
    >
      <CardBody>
        <VStack align="start" spacing={4}>
          <Icon as={icon} w={8} h={8} color={color} />
          <Stack spacing={2}>
            <Text fontSize="2xl" color={"gray.700"} fontWeight="bold">
              {value}
            </Text>
            <Text color="gray.600">{label}</Text>
          </Stack>
        </VStack>
      </CardBody>
    </MotionCard>
  );
}
