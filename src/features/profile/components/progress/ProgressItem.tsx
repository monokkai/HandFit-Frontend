import { Box, HStack, Progress, Skeleton, Text } from "@chakra-ui/react";
import { ProgressItemData } from "../../lib/buildProgressItems";

type ProgressItemProps = {
  item: ProgressItemData;
  isLoading: boolean;
};

export default function ProgressItem({ item, isLoading }: ProgressItemProps) {
  return (
    <Box>
      <HStack justify="space-between" mb={2}>
        <Text fontWeight="medium">{item.label}</Text>
        {isLoading ? (
          <Skeleton height="20px" width="100px" borderRadius="md" />
        ) : (
          <Text color={`${item.color}.500`} fontWeight="semibold">
            {item.value}
          </Text>
        )}
      </HStack>
      {isLoading ? (
        <Skeleton height="12px" borderRadius="full" />
      ) : (
        <Progress
          value={item.progress}
          colorScheme={item.color}
          height="10px"
          borderRadius="full"
          bg={`${item.color}.100`}
          transition="all 0.4s ease"
        />
      )}
    </Box>
  );
}
