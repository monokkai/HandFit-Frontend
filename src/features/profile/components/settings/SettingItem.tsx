import { Box, Button, Text } from "@chakra-ui/react";
import { SettingItemData } from "../../hooks/useTrainingSettings";

export default function SettingItem({ item }: { item: SettingItemData }) {
  return (
    <Box>
      <Text fontWeight="medium" fontSize="sm" color="gray.500" mb={2}>
        {item.label}
      </Text>
      <Button
        colorScheme={item.color}
        variant="outline"
        size="lg"
        fontWeight="semibold"
        borderRadius="xl"
        px={6}
        width="100%"
        textAlign="left"
        _hover={{
          bg: `${item.color}.50`,
        }}
      >
        {item.value}
      </Button>
    </Box>
  );
}
