"use client";

import {
  Avatar,
  Box,
  Flex,
  HStack,
  Icon,
  Menu,
  MenuButton,
  MenuDivider,
  MenuItem,
  MenuList,
  Text,
} from "@chakra-ui/react";
import { ChevronDownIcon } from "@chakra-ui/icons";
import { FaDumbbell, FaUser, FaSignOutAlt } from "react-icons/fa";
import { getDicebearAvatarUrl } from "@/shared/lib/avatar";

type UserMenuProps = {
  username: string;
  onLogout: () => void;
};

const menuItemStyles = {
  bg: "white",
  borderRadius: "md",
  fontSize: "sm",
  py: 2,
  _hover: { bg: "gray.50" },
};

export default function UserMenu({ username, onLogout }: UserMenuProps) {
  const avatarUrl = getDicebearAvatarUrl(username);

  return (
    <Menu placement="bottom-end" gutter={12}>
      <MenuButton
        ml={2}
        pl={1}
        pr={2}
        h="36px"
        borderRadius="full"
        transition="background-color 0.15s"
        _hover={{ bg: "blackAlpha.50" }}
        _active={{ bg: "blackAlpha.100" }}
        aria-label="Open account menu"
      >
        <HStack spacing={1}>
          <Avatar size="sm" name={username} src={avatarUrl} bg="brand.300" />
          <ChevronDownIcon color="gray.500" />
        </HStack>
      </MenuButton>
      <MenuList
        bg="white"
        color="gray.800"
        border="1px solid"
        borderColor="gray.100"
        borderRadius="xl"
        boxShadow="0 12px 32px rgba(16, 24, 40, 0.12)"
        p={1.5}
        minW="220px"
      >
        <Flex align="center" gap={3} px={3} py={2.5}>
          <Avatar size="sm" name={username} src={avatarUrl} bg="brand.300" />
          <Box minW={0}>
            <Text fontSize="xs" color="gray.500">
              Signed in as
            </Text>
            <Text
              fontSize="sm"
              fontWeight="semibold"
              color="gray.900"
              noOfLines={1}
            >
              {username}
            </Text>
          </Box>
        </Flex>
        <MenuDivider borderColor="gray.100" my={1} />
        <MenuItem
          {...menuItemStyles}
          icon={<Icon as={FaUser} color="gray.500" />}
          onClick={() => (window.location.href = "/profile")}
        >
          Profile
        </MenuItem>
        <MenuItem
          {...menuItemStyles}
          icon={<Icon as={FaDumbbell} color="gray.500" />}
          onClick={() => (window.location.href = "/trainings")}
        >
          Trainings
        </MenuItem>
        <MenuDivider borderColor="gray.100" my={1} />
        <MenuItem
          {...menuItemStyles}
          color="red.500"
          _hover={{ bg: "red.50" }}
          icon={<Icon as={FaSignOutAlt} />}
          onClick={onLogout}
        >
          Logout
        </MenuItem>
      </MenuList>
    </Menu>
  );
}
