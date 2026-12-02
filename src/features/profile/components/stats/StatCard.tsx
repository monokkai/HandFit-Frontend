"use client";

import {
  Box,
  Card,
  CardBody,
  HStack,
  Stat,
  StatLabel,
  StatNumber,
  Skeleton,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { StatsData } from "../../hooks/useProfileStats";

const MotionCard = motion(Card);

type StatCardProps = {
  stat: StatsData;
  index: number;
  isLoading: boolean;
};

export default function StatCard({ stat, index, isLoading }: StatCardProps) {
  return (
    <MotionCard
      bg="white"
      color="black"
      boxShadow="md"
      borderRadius="2xl"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.25 }}
    >
      <CardBody>
        <Stat>
          <HStack spacing={4} align="center">
            <Box
              p={3}
              bg={`${stat.color}.100`}
              color={`${stat.color}.500`}
              borderRadius="full"
              boxSize="48px"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <stat.icon size={20} />
            </Box>
            <Box>
              <StatLabel fontSize="sm" color="gray.500">
                {stat.label}
              </StatLabel>
              {isLoading ? (
                <Skeleton height="24px" width="60px" borderRadius="md" />
              ) : (
                <StatNumber fontSize="xl" fontWeight="bold">
                  {stat.value}
                </StatNumber>
              )}
            </Box>
          </HStack>
        </Stat>
      </CardBody>
    </MotionCard>
  );
}
