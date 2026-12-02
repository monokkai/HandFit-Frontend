import { HStack, Icon, Text } from "@chakra-ui/react";
import { FaFire } from "react-icons/fa";
import { formatStreakDays } from "./dashboardNavItems";

export default function StreakChip({ days }: { days: number }) {
  return (
    <HStack
      spacing={1.5}
      px={3}
      h="32px"
      borderRadius="full"
      bg="orange.50"
      color="orange.600"
      fontSize="sm"
      fontWeight="semibold"
      title="Current Streak"
    >
      <Icon as={FaFire} boxSize={3.5} />
      <Text>{formatStreakDays(days)}</Text>
    </HStack>
  );
}
