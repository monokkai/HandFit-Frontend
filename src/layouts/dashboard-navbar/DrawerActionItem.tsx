import { Flex, Icon, Text } from "@chakra-ui/react";
import { IconType } from "react-icons";

type DrawerActionItemProps = {
  label: string;
  onClick: () => void;
  icon?: IconType;
  isActive?: boolean;
  tone?: "default" | "danger";
};

export default function DrawerActionItem({
  label,
  onClick,
  icon,
  isActive = false,
  tone = "default",
}: DrawerActionItemProps) {
  const isDanger = tone === "danger";

  return (
    <Flex
      as="button"
      onClick={onClick}
      align="center"
      gap={3}
      w="full"
      px={3}
      py={2.5}
      borderRadius="lg"
      textAlign="left"
      bg={isActive ? "brand.50" : "transparent"}
      color={isDanger ? "red.500" : isActive ? "gray.900" : "gray.700"}
      fontWeight={isActive ? "semibold" : "medium"}
      transition="background-color 0.15s"
      _hover={{ bg: isDanger ? "red.50" : isActive ? "brand.50" : "gray.50" }}
    >
      {icon && (
        <Icon
          as={icon}
          boxSize={4}
          color={isDanger ? "red.500" : isActive ? "brand.600" : "gray.500"}
        />
      )}
      <Text fontSize="md">{label}</Text>
    </Flex>
  );
}
