"use client";

import {
  Avatar,
  Box,
  Divider,
  HStack,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
} from "@chakra-ui/react";
import { FaUserCircle, FaSignOutAlt, FaDumbbell, FaFire } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { getDicebearAvatarUrl } from "@/shared/lib/avatar";
import { dashboardNavItems, formatStreak } from "./dashboardNavItems";

type DashboardDesktopMenuProps = {
  username?: string;
  currentStreak: number;
  onLogout: () => Promise<void>;
};

const itemHover = { bg: "gray.100" };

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

  return (
    <HStack spacing={4}>
      <Box display="flex" alignItems="center" bg="transparent" gap={4}>
        {dashboardNavItems.map((item) => (
          <Box
            key={item.path}
            as="button"
            onClick={() => router.push(item.path)}
            display="flex"
            alignItems="center"
            gap={2}
            py={2}
            px={3}
            borderRadius="md"
            _hover={itemHover}
            color="black"
          >
            {item.icon}
            <Text fontSize="md" color="black">
              {item.label}
            </Text>
          </Box>
        ))}

        {username ? (
          <Menu>
            <MenuButton>
              <Avatar
                size="sm"
                name={username}
                src={getDicebearAvatarUrl(username)}
                cursor="pointer"
                _hover={{ opacity: 0.8 }}
              />
            </MenuButton>
            <MenuList bg="white" color="black" borderColor="gray.200">
              <MenuItem
                icon={<FaUserCircle />}
                onClick={() => router.push("/profile")}
                bg="white"
                _hover={itemHover}
                color="black"
              >
                Profile Settings
              </MenuItem>
              <MenuItem
                icon={<FaDumbbell />}
                onClick={() => router.push("/trainings")}
                bg="white"
                _hover={itemHover}
                color="black"
              >
                Trainings
              </MenuItem>
              <MenuItem
                icon={<FaFire />}
                color="green.600"
                bg="white"
                _hover={itemHover}
              >
                {formatStreak(currentStreak)}
              </MenuItem>
              <Divider />
              <MenuItem
                icon={<FaSignOutAlt />}
                onClick={handleLogout}
                color="red.600"
                bg="white"
                _hover={{ bg: "red.50" }}
              >
                Sign Out
              </MenuItem>
            </MenuList>
          </Menu>
        ) : (
          <HStack spacing={3}>
            <Box
              as="button"
              onClick={() => router.push("/auth")}
              py={2}
              px={4}
              borderRadius="md"
              _hover={{ bg: "blue.50" }}
              color="blue.600"
            >
              Sign In
            </Box>
            <Box
              as="button"
              onClick={() => router.push("/signup")}
              py={2}
              px={4}
              borderRadius="md"
              bg="blue.600"
              color="white"
              _hover={{ bg: "blue.700" }}
            >
              Sign Up
            </Box>
          </HStack>
        )}
      </Box>
    </HStack>
  );
}
