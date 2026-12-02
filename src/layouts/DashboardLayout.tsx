"use client";

import { Box, BoxProps } from "@chakra-ui/react";
import DashboardNavbar from "./dashboard-navbar/DashboardNavbar";

type DashboardLayoutProps = {
  children: React.ReactNode;
  bg?: BoxProps["bg"];
  mainProps?: BoxProps;
};

export default function DashboardLayout({
  children,
  bg,
  mainProps,
}: DashboardLayoutProps) {
  return (
    <Box bg={bg}>
      <DashboardNavbar />
      <Box as="main" {...mainProps}>
        {children}
      </Box>
    </Box>
  );
}
