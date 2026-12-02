"use client";

import { Box, Container, Flex, HStack, Text } from "@chakra-ui/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/features/auth/context/AuthProvider";
import useUserProfile from "@/features/profile/hooks/useUserProfile";
import { dashboardNavItems, isNavItemActive } from "./dashboardNavItems";
import NavTab from "./NavTab";
import DashboardMobileMenu from "./DashboardMobileMenu";
import DashboardDesktopMenu from "./DashboardDesktopMenu";

const DashboardNavbar: React.FC = () => {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { data: profile } = useUserProfile(user?.id);

  const currentStreak = profile?.currentStreak || 0;

  return (
    <Box
      as="nav"
      position="fixed"
      top={0}
      left={0}
      right={0}
      zIndex={1000}
      bg="rgba(255, 255, 255, 0.85)"
      backdropFilter="saturate(180%) blur(12px)"
      borderBottom="1px solid"
      borderColor="gray.100"
    >
      <Container maxW="6xl" px={{ base: 4, md: 6 }}>
        <Flex h="64px" align="center" justify="space-between" gap={6}>
          <HStack spacing={8} h="full">
            <Link href="/trainings">
              <HStack spacing={2}>
                <Box boxSize="10px" borderRadius="full" bg="brand.400" />
                <Text
                  fontSize="xl"
                  fontWeight="bold"
                  color="gray.900"
                  letterSpacing="-0.02em"
                >
                  HandFit
                </Text>
              </HStack>
            </Link>

            <HStack
              as="ul"
              listStyleType="none"
              spacing={1}
              h="full"
              display={{ base: "none", md: "flex" }}
            >
              {dashboardNavItems.map((item) => (
                <Box as="li" key={item.path} h="full">
                  <NavTab
                    item={item}
                    isActive={isNavItemActive(pathname, item.path)}
                  />
                </Box>
              ))}
            </HStack>
          </HStack>

          <Box display={{ base: "none", md: "block" }}>
            <DashboardDesktopMenu
              username={user?.username}
              currentStreak={currentStreak}
              onLogout={logout}
            />
          </Box>

          <Box display={{ base: "block", md: "none" }}>
            <DashboardMobileMenu
              username={user?.username}
              currentStreak={currentStreak}
              onLogout={logout}
            />
          </Box>
        </Flex>
      </Container>
    </Box>
  );
};

export default DashboardNavbar;
