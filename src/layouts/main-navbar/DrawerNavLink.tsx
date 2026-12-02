import { Flex, Icon, Text } from "@chakra-ui/react";
import Link from "next/link";
import { IconType } from "react-icons";

type DrawerNavLinkProps = {
  href: string;
  isActive: boolean;
  onClick: (e: React.MouseEvent<HTMLElement>) => void;
  icon?: IconType;
  children: React.ReactNode;
};

export default function DrawerNavLink({
  href,
  isActive,
  onClick,
  icon,
  children,
}: DrawerNavLinkProps) {
  return (
    <Flex
      as={Link}
      href={href}
      onClick={onClick}
      align="center"
      gap={3}
      w="full"
      px={3}
      py={2.5}
      borderRadius="lg"
      bg={isActive ? "brand.50" : "transparent"}
      color={isActive ? "gray.900" : "gray.700"}
      fontWeight={isActive ? "semibold" : "medium"}
      transition="background-color 0.15s"
      _hover={{ bg: isActive ? "brand.50" : "gray.50" }}
    >
      {icon && (
        <Icon
          as={icon}
          boxSize={4}
          color={isActive ? "brand.600" : "gray.500"}
        />
      )}
      <Text fontSize="md">{children}</Text>
    </Flex>
  );
}
