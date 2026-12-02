import { Box, Flex, Text } from "@chakra-ui/react";
import { SettingItemData } from "../../hooks/useTrainingSettings";

export default function SettingItem({ item }: { item: SettingItemData }) {
  return (
    <Flex
      align="center"
      gap={3}
      p={4}
      borderRadius="xl"
      border="1px solid"
      borderColor="gray.100"
      bg="white"
      transition="border-color 0.15s, background-color 0.15s"
      _hover={{ borderColor: `${item.color}.200`, bg: `${item.color}.50` }}
    >
      <Box
        w="4px"
        alignSelf="stretch"
        borderRadius="full"
        bg={`${item.color}.400`}
      />
      <Box minW={0}>
        <Text
          fontSize="xs"
          fontWeight="semibold"
          color="gray.500"
          textTransform="uppercase"
          letterSpacing="wider"
          mb={1}
        >
          {item.label}
        </Text>
        <Text
          fontSize="md"
          fontWeight="semibold"
          color="gray.900"
          noOfLines={1}
        >
          {item.value}
        </Text>
      </Box>
    </Flex>
  );
}
