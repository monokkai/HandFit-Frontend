"use client";

import {
  Avatar,
  Button,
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
import { FaUserCircle, FaSignOutAlt, FaDumbbell } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { getDicebearAvatarUrl } from "@/shared/lib/avatar";
import StreakChip from "./StreakChip";

type DashboardDesktopMenuProps = {
  username?: string;
  currentStreak: number;
  onLogout: () => Promise<void>;
};

const menuItemStyles = {
  bg: "white",
  borderRadius: "md",
  fontSize: "sm",
  py: 2,
  _hover: { bg: "gray.50" },
};

export default function DashboardDesktopMenu({
  username,
  currentStreak,
  onLogout,
}: DashboardDesktopMenuProps) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await onLogout();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (!username) {
    return (
      <HStack spacing={2}>
        <Button
          variant="ghost"
          size="sm"
          borderRadius="full"
          color="gray.700"
          onClick={() => router.push("/auth")}
        >
          Sign In
        </Button>
        <Button
          size="sm"
          borderRadius="full"
          bg="gray.900"
          color="white"
          _hover={{ bg: "gray.700" }}
          onClick={() => router.push("/signup")}
        >
          Sign Up
        </Button>
      </HStack>
    );
  }

  return (
    <HStack spacing={3}>
      <StreakChip days={currentStreak} />
      <Menu placement="bottom-end">
        <MenuButton
          as={Button}
          variant="ghost"
          h="40px"
          pl={1}
          pr={2}
          borderRadius="full"
          _hover={{ bg: "gray.50" }}
          _active={{ bg: "gray.100" }}
          rightIcon={<ChevronDownIcon color="gray.500" />}
        >
          <HStack spacing={2}>
            <Avatar
              size="sm"
              name={username}
              src={getDicebearAvatarUrl(username)}
              bg="brand.300"
            />
            <Text fontSize="sm" fontWeight="semibold" color="gray.800">
              {username}
            </Text>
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
          minW="200px"
        >
          <MenuItem
            {...menuItemStyles}
            icon={<Icon as={FaUserCircle} color="gray.500" />}
            onClick={() => router.push("/profile")}
          >
            Profile Settings
          </MenuItem>
          <MenuItem
            {...menuItemStyles}
            icon={<Icon as={FaDumbbell} color="gray.500" />}
            onClick={() => router.push("/trainings")}
          >
            Trainings
          </MenuItem>
          <MenuDivider borderColor="gray.100" />
          <MenuItem
            {...menuItemStyles}
            color="red.500"
            _hover={{ bg: "red.50" }}
            icon={<Icon as={FaSignOutAlt} />}
            onClick={handleLogout}
          >
            Sign Out
          </MenuItem>
        </MenuList>
      </Menu>
    </HStack>
  );
}
