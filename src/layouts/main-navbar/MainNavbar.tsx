"use client";

import { Flex, IconButton, useDisclosure, Spacer } from "@chakra-ui/react";
import { HamburgerIcon } from "@chakra-ui/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "@/features/auth/context/AuthProvider";
import { getTopMenuItems } from "./navItems";
import { ghostHover } from "./navStyles";
import { useNavbarScroll } from "./useNavbarScroll";
import DesktopNav from "./DesktopNav";
import MobileDrawer from "./MobileDrawer";
import ScrollSignInButton from "./ScrollSignInButton";

const MotionFlex = motion(Flex);

const MainNavbar: React.FC = () => {
  const pathname = usePathname();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { user, isLoading, logout } = useAuth();
  const { isScrolled, navbarWidth } = useNavbarScroll();

  const topMenuItems = getTopMenuItems(!!user);

  return (
    <MotionFlex
      position="fixed"
      top="1.5rem"
      left="50%"
      zIndex="50"
      style={{ maxWidth: navbarWidth }}
      px={{ base: 3, md: 4 }}
      py={2}
      border="1px solid"
      borderColor="rgba(0, 0, 0, 0.1)"
      borderRadius={30}
      boxShadow="0 4px 12px rgba(0, 0, 0, 0.1)"
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      color="black"
      transform="translateX(-50%)"
      _hover={{
        transition: "all 0.2s ease-in-out",
        boxShadow: "0 0 20px rgba(0, 0, 0, 0.1)",
      }}
      backdropFilter="blur(8px)"
      bg="rgba(255, 255, 255, 0.7)"
    >
      <IconButton
        aria-label="Open menu"
        icon={<HamburgerIcon />}
        display={{ base: "flex", md: "none" }}
        onClick={onOpen}
        variant="ghost"
        color="black"
        _hover={ghostHover}
      />

      <Link
        href="/"
        aria-label="Go to homepage"
        className="p-2 tracking-tight text-2xl font-bold transition-all text-black hover:opacity-80"
      >
        HandFit
      </Link>

      <Spacer display={{ base: "none", md: "block" }} />

      <DesktopNav
        items={topMenuItems}
        pathname={pathname}
        username={!isLoading && user ? user.username : undefined}
        onLogout={logout}
      />

      <ScrollSignInButton
        isVisible={isScrolled && !isLoading && !user}
        pathname={pathname}
      />

      <MobileDrawer
        isOpen={isOpen}
        onClose={onClose}
        items={topMenuItems}
        pathname={pathname}
        isLoggedIn={!!user}
        isLoading={isLoading}
        onLogout={logout}
      />
    </MotionFlex>
  );
};

export default MainNavbar;
