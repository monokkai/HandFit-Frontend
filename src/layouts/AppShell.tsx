"use client";

import { usePathname } from "next/navigation";
import { Box } from "@chakra-ui/react";
import MainNavbar from "./main-navbar/MainNavbar";
import Footer from "./footer/Footer";
import OnboardingPopup from "@/features/profile/components/onboarding/OnboardingPopup";

const pathsWithoutMainLayout = ["/auth", "/signup", "/trainings", "/profile"];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showMainLayout = !pathsWithoutMainLayout.some((path) =>
    pathname?.startsWith(path),
  );

  return (
    <Box>
      {showMainLayout && <MainNavbar />}
      <Box as="main" className="bg-white text-white">
        <OnboardingPopup />
        {children}
      </Box>
      {showMainLayout && <Footer />}
    </Box>
  );
}
