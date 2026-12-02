"use client";

import {
  Box,
  Divider,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  IconButton,
  Text,
  VStack,
  useDisclosure,
} from "@chakra-ui/react";
import {
  FaBars,
  FaUserCircle,
  FaSignOutAlt,
  FaDumbbell,
  FaFire,
} from "react-icons/fa";
import { useRouter } from "next/navigation";
import { dashboardNavItems, formatStreak } from "./dashboardNavItems";
import DrawerActionItem from "./DrawerActionItem";

type DashboardMobileMenuProps = {
  isLoggedIn: boolean;
  currentStreak: number;
  onLogout: () => Promise<void>;
};

export default function DashboardMobileMenu({
  isLoggedIn,
  currentStreak,
  onLogout,
}: DashboardMobileMenuProps) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const router = useRouter();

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
    <Box color={"black"} bg={"#9adb16"} borderRadius={5}>
      <IconButton
        aria-label="Open menu"
        icon={<FaBars />}
        variant="ghost"
        onClick={onOpen}
      />
      <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent bg={"white"} color="black">
          <DrawerCloseButton />
          <DrawerHeader color="black">HandFit</DrawerHeader>
          <DrawerBody bg={"white"} color={"black"}>
            <VStack
              bg={"white"}
              color={"black"}
              spacing={4}
              align="stretch"
              py={4}
            >
              {dashboardNavItems.map((item) => (
                <DrawerActionItem
                  key={item.path}
                  icon={item.icon}
                  label={item.label}
                  onClick={() => navigate(item.path)}
                />
              ))}

              <Divider />

              {isLoggedIn ? (
                <>
                  <DrawerActionItem
                    icon={<FaUserCircle size={18} />}
                    label="Profile Settings"
                    onClick={() => navigate("/profile")}
                  />
                  <DrawerActionItem
                    icon={<FaDumbbell size={18} />}
                    label="Trainings"
                    onClick={() => navigate("/trainings")}
                  />

                  <Box
                    py={2}
                    px={4}
                    display="flex"
                    alignItems="center"
                    gap={3}
                    color="green.600"
                  >
                    <FaFire size={18} />
                    <Text fontSize="md" color="green.600">
                      {formatStreak(currentStreak)}
                    </Text>
                  </Box>

                  <Divider />

                  <DrawerActionItem
                    icon={<FaSignOutAlt size={18} />}
                    label="Sign Out"
                    onClick={handleLogout}
                    color="red.600"
                    hoverBg="red.50"
                  />
                </>
              ) : (
                <>
                  <DrawerActionItem
                    label="Sign In"
                    onClick={() => navigate("/auth")}
                    color="blue.600"
                    hoverBg="blue.50"
                  />
                  <DrawerActionItem
                    label="Create Account"
                    onClick={() => navigate("/signup")}
                  />
                </>
              )}
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
}
