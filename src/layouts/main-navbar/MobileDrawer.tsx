"use client";

import {
  Box,
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  VStack,
} from "@chakra-ui/react";
import Link from "next/link";
import { FaDumbbell, FaUser, FaSignOutAlt } from "react-icons/fa";
import { NavbarItem } from "./navItems";
import { signInHover } from "./navStyles";
import { handleFaqLinkClick } from "./scrollToFaq";
import DrawerNavLink from "./DrawerNavLink";

type MobileDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  items: NavbarItem[];
  pathname: string | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  onLogout: () => void;
};

export default function MobileDrawer({
  isOpen,
  onClose,
  items,
  pathname,
  isLoggedIn,
  isLoading,
  onLogout,
}: MobileDrawerProps) {
  return (
    <Drawer placement="left" onClose={onClose} isOpen={isOpen}>
      <DrawerOverlay />
      <DrawerContent bg="white">
        <DrawerCloseButton />
        <DrawerHeader borderBottomWidth="1px" color="black">
          HandFit
        </DrawerHeader>
        <DrawerBody>
          <VStack alignItems="flex-start" spacing={4}>
            {items.map(({ href, label }) => (
              <DrawerNavLink
                key={href}
                href={href}
                isActive={pathname === href}
                onClick={(e) => {
                  handleFaqLinkClick(e, href);
                  onClose();
                }}
              >
                {label}
              </DrawerNavLink>
            ))}

            {!isLoading && isLoggedIn ? (
              <>
                <DrawerNavLink
                  href="/profile"
                  isActive={pathname === "/profile"}
                  onClick={onClose}
                  icon={<FaUser size={14} />}
                >
                  Profile
                </DrawerNavLink>

                <DrawerNavLink
                  href="/trainings"
                  isActive={pathname === "/trainings"}
                  onClick={onClose}
                  icon={<FaDumbbell size={14} />}
                >
                  Trainings
                </DrawerNavLink>

                <Box
                  onClick={() => {
                    onLogout();
                    onClose();
                  }}
                  style={{
                    position: "relative",
                    padding: "4px 0",
                    width: "100%",
                    color: "#E53E3E",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <FaSignOutAlt size={14} />
                  Logout
                </Box>
              </>
            ) : (
              !isLoading && (
                <Link href="/auth" passHref onClick={onClose}>
                  <Button
                    bg={pathname === "/login" ? "brand.400" : "brand.300"}
                    color="black"
                    _hover={{ bg: "brand.400", ...signInHover }}
                    borderRadius={20}
                  >
                    Sign In
                  </Button>
                </Link>
              )
            )}
          </VStack>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}
