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
  HStack,
  Text,
  VStack,
} from "@chakra-ui/react";
import Link from "next/link";
import { FaDumbbell, FaUser, FaSignOutAlt } from "react-icons/fa";
import { getDicebearAvatarUrl } from "@/shared/lib/avatar";
import DrawerActionItem from "../common/DrawerActionItem";
import { NavbarItem } from "./navItems";
import { handleFaqLinkClick } from "./scrollToFaq";
import DrawerNavLink from "./DrawerNavLink";

type MobileDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  items: NavbarItem[];
  pathname: string | null;
  username?: string;
  isLoading: boolean;
  onLogout: () => void;
};

export default function MobileDrawer({
  isOpen,
  onClose,
  items,
  pathname,
  username,
  isLoading,
  onLogout,
}: MobileDrawerProps) {
  const isLoggedIn = !isLoading && !!username;

  return (
    <Drawer placement="left" onClose={onClose} isOpen={isOpen} size="xs">
      <DrawerOverlay bg="blackAlpha.400" backdropFilter="blur(4px)" />
      <DrawerContent bg="white" color="gray.800">
        <DrawerCloseButton top={4} />

        <Box px={5} pt={6} pb={5}>
          {isLoggedIn ? (
            <Flex align="center" gap={3}>
              <Avatar
                size="md"
                name={username}
                src={getDicebearAvatarUrl(username)}
                bg="brand.300"
              />
              <Box minW={0}>
                <Text fontSize="xs" color="gray.500">
                  Signed in as
                </Text>
                <Text fontWeight="semibold" color="gray.900" noOfLines={1}>
                  {username}
                </Text>
              </Box>
            </Flex>
          ) : (
            <HStack spacing={2}>
              <Box boxSize="10px" borderRadius="full" bg="brand.400" />
              <Text fontSize="xl" fontWeight="bold" color="gray.900">
                HandFit
              </Text>
            </HStack>
          )}
        </Box>

        <Divider borderColor="gray.100" />

        <DrawerBody px={3} py={4}>
          <VStack spacing={1} align="stretch">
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

            {isLoggedIn && (
              <>
                <Divider borderColor="gray.100" my={2} />
                <DrawerNavLink
                  href="/profile"
                  isActive={pathname === "/profile"}
                  onClick={onClose}
                  icon={FaUser}
                >
                  Profile
                </DrawerNavLink>
                <DrawerNavLink
                  href="/trainings"
                  isActive={pathname === "/trainings"}
                  onClick={onClose}
                  icon={FaDumbbell}
                >
                  Trainings
                </DrawerNavLink>
              </>
            )}
          </VStack>
        </DrawerBody>

        {!isLoading && (
          <DrawerFooter
            borderTop="1px solid"
            borderColor="gray.100"
            px={3}
            py={3}
          >
            {isLoggedIn ? (
              <DrawerActionItem
                icon={FaSignOutAlt}
                label="Logout"
                tone="danger"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
              />
            ) : (
              <Button
                as={Link}
                href="/auth"
                onClick={onClose}
                w="full"
                borderRadius="full"
                bg="brand.300"
                color="black"
                fontWeight="semibold"
                _hover={{ bg: "brand.400" }}
              >
                Sign In
              </Button>
            )}
          </DrawerFooter>
        )}
      </DrawerContent>
    </Drawer>
  );
}
