"use client";

import {
  Box,
  Container,
  HStack,
  Text,
  useBreakpointValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useAuth } from "@/features/auth/context/AuthProvider";
import useUserProfile from "@/features/profile/hooks/useUserProfile";
import DashboardMobileMenu from "./DashboardMobileMenu";
import DashboardDesktopMenu from "./DashboardDesktopMenu";

const MotionBox = motion(Box);

const DashboardNavbar: React.FC = () => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  const { user, logout } = useAuth();
  const { data: profile } = useUserProfile(user?.id);

  const currentStreak = profile?.currentStreak || 0;

  return (
    <Box
      as="nav"
      bg="white"
      boxShadow="sm"
      position="fixed"
      top={0}
      left={0}
      right={0}
      zIndex={1000}
    >
      <Container maxW="container.xl">
        <MotionBox
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          <HStack h="64px" justify="space-between" align="center">
            <Link href="/trainings">
              <Text fontSize="2xl" fontWeight="bold" color="black">
                HandFit
              </Text>
            </Link>

            {isMobile ? (
              <DashboardMobileMenu
                isLoggedIn={!!user}
                currentStreak={currentStreak}
                onLogout={logout}
              />
            ) : (
              <DashboardDesktopMenu
                username={user?.username}
                currentStreak={currentStreak}
                onLogout={logout}
              />
            )}
          </HStack>
        </MotionBox>
      </Container>
    </Box>
  );
};

export default DashboardNavbar;
