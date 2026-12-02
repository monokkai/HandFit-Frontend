"use client";

import {
  Avatar,
  Box,
  Button,
  Divider,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerFooter,
  DrawerOverlay,
  Flex,
  IconButton,
  Text,
  VStack,
  useDisclosure,
} from "@chakra-ui/react";
import { HamburgerIcon } from "@chakra-ui/icons";
import { FaSignOutAlt } from "react-icons/fa";
import { usePathname, useRouter } from "next/navigation";
import { getDicebearAvatarUrl } from "@/shared/lib/avatar";
import { dashboardNavItems, isNavItemActive } from "./dashboardNavItems";
import DrawerActionItem from "../common/DrawerActionItem";
import StreakChip from "./StreakChip";

type DashboardMobileMenuProps = {
  username?: string;
  currentStreak: number;
  onLogout: () => Promise<void>;
};

export default function DashboardMobileMenu({
  username,
  currentStreak,
  onLogout,
}: DashboardMobileMenuProps) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const router = useRouter();
  const pathname = usePathname();

  const navigate = (path: string) => {
    router.push(path);
    onClose();
  };

  const handleLogout = async () => {
    try {
      await onLogout();
      onClose();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <>
      <IconButton
        aria-label="Open menu"
        icon={<HamburgerIcon boxSize={5} />}
        variant="ghost"
        borderRadius="full"
        color="gray.800"
        _hover={{ bg: "gray.100" }}
        onClick={onOpen}
      />
      <Drawer isOpen={isOpen} placement="right" onClose={onClose} size="xs">
        <DrawerOverlay bg="blackAlpha.400" backdropFilter="blur(4px)" />
        <DrawerContent bg="white" color="gray.800">
          <DrawerCloseButton top={4} />

          <Box px={5} pt={6} pb={5}>
            {username ? (
              <Flex align="center" gap={3}>
                <Avatar
                  size="md"
                  name={username}
                  src={getDicebearAvatarUrl(username)}
                  bg="brand.300"
                />
                <Box minW={0}>
                  <Text fontWeight="semibold" color="gray.900" noOfLines={1}>
                    {username}
                  </Text>
                  <Box mt={1.5}>
                    <StreakChip days={currentStreak} />
                  </Box>
                </Box>
              </Flex>
            ) : (
              <Text fontSize="xl" fontWeight="bold" color="gray.900">
                HandFit
              </Text>
            )}
          </Box>

          <Divider borderColor="gray.100" />

          <DrawerBody px={3} py={4}>
            <VStack spacing={1} align="stretch">
              {dashboardNavItems.map((item) => (
                <DrawerActionItem
                  key={item.path}
                  icon={item.icon}
                  label={item.label}
                  isActive={isNavItemActive(pathname, item.path)}
                  onClick={() => navigate(item.path)}
                />
              ))}
            </VStack>
          </DrawerBody>

          <DrawerFooter
            borderTop="1px solid"
            borderColor="gray.100"
            px={3}
            py={3}
          >
            {username ? (
              <DrawerActionItem
                icon={FaSignOutAlt}
                label="Sign Out"
                tone="danger"
                onClick={handleLogout}
              />
            ) : (
              <VStack spacing={2} w="full">
                <Button
                  w="full"
                  borderRadius="full"
                  bg="gray.900"
                  color="white"
                  _hover={{ bg: "gray.700" }}
                  onClick={() => navigate("/auth")}
                >
                  Sign In
                </Button>
                <Button
                  w="full"
                  borderRadius="full"
                  variant="outline"
                  borderColor="gray.200"
                  color="gray.800"
                  onClick={() => navigate("/signup")}
                >
                  Create Account
                </Button>
              </VStack>
            )}
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>
  );
}
