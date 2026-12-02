import { Box, HStack, Icon, Text } from "@chakra-ui/react";
import Link from "next/link";
import { DashboardNavItem } from "./dashboardNavItems";

type NavTabProps = {
  item: DashboardNavItem;
  isActive: boolean;
};

export default function NavTab({ item, isActive }: NavTabProps) {
  return (
    <Box
      as={Link}
      href={item.path}
      position="relative"
      h="64px"
      display="flex"
      alignItems="center"
      px={3}
      color={isActive ? "gray.900" : "gray.500"}
      fontWeight={isActive ? "semibold" : "medium"}
      transition="color 0.15s"
      _hover={{ color: "gray.900" }}
      _after={{
        content: '""',
        position: "absolute",
        left: 3,
        right: 3,
        bottom: 0,
        h: "2px",
        borderRadius: "full",
        bg: isActive ? "brand.400" : "transparent",
      }}
    >
      <HStack spacing={2}>
        <Icon as={item.icon} boxSize={4} />
        <Text fontSize="sm">{item.label}</Text>
      </HStack>
    </Box>
  );
}
