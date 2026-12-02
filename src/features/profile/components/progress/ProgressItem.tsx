import {
  Box,
  CircularProgress,
  CircularProgressLabel,
  Flex,
  Skeleton,
  SkeletonCircle,
  Text,
} from "@chakra-ui/react";
import { ProgressItemData } from "../../lib/buildProgressItems";

type ProgressItemProps = {
  item: ProgressItemData;
  isLoading: boolean;
};

export default function ProgressItem({ item, isLoading }: ProgressItemProps) {
  return (
    <Flex
      align="center"
      gap={4}
      p={4}
      borderRadius="xl"
      bg="gray.50"
      border="1px solid"
      borderColor="gray.100"
    >
      {isLoading ? (
        <SkeletonCircle size="14" />
      ) : (
        <CircularProgress
          value={item.progress}
          color={`${item.color}.400`}
          trackColor={`${item.color}.100`}
          size="56px"
          thickness="10px"
          capIsRound
        >
          <CircularProgressLabel
            fontSize="xs"
            fontWeight="bold"
            color="gray.700"
          >
            {Math.round(item.progress)}%
          </CircularProgressLabel>
        </CircularProgress>
      )}
      <Box flex={1} minW={0}>
        <Text fontSize="sm" color="gray.500" fontWeight="medium" mb={1}>
          {item.label}
        </Text>
        {isLoading ? (
          <Skeleton h="20px" w="110px" borderRadius="md" />
        ) : (
          <Text fontSize="lg" fontWeight="semibold" color="gray.900">
            {item.value}
          </Text>
        )}
      </Box>
    </Flex>
  );
}
