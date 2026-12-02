"use client";

import { Box, CardBody, Flex, Skeleton, Text } from "@chakra-ui/react";
import SurfaceCard from "./SurfaceCard";

type StatTileProps = {
  label: string;
  value: React.ReactNode;
  icon: React.ElementType;
  color: string;
  index?: number;
  isLoading?: boolean;
};

export default function StatTile({
  label,
  value,
  icon: Icon,
  color,
  index = 0,
  isLoading = false,
}: StatTileProps) {
  return (
    <SurfaceCard delay={index * 0.04} h="full">
      <CardBody p={5}>
        <Flex justify="space-between" align="flex-start" mb={4}>
          <Text fontSize="sm" fontWeight="medium" color="gray.500">
            {label}
          </Text>
          <Flex
            boxSize="36px"
            borderRadius="lg"
            bg={`${color}.50`}
            color={`${color}.500`}
            align="center"
            justify="center"
            flexShrink={0}
          >
            <Icon size={16} />
          </Flex>
        </Flex>
        {isLoading ? (
          <Skeleton h="32px" w="64px" borderRadius="md" />
        ) : (
          <Text
            fontSize="3xl"
            fontWeight="bold"
            lineHeight="1"
            color="gray.900"
            letterSpacing="-0.02em"
          >
            {value}
          </Text>
        )}
        <Box mt={4} h="3px" w="32px" borderRadius="full" bg={`${color}.400`} />
      </CardBody>
    </SurfaceCard>
  );
}
