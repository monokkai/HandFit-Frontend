"use client";

import { Button, Flex } from "@chakra-ui/react";
import Link from "next/link";
import { NavbarItem } from "./navItems";
import { getNavButtonStyles } from "./navStyles";
import { handleFaqLinkClick } from "./scrollToFaq";
import UserMenu from "./UserMenu";

type DesktopNavProps = {
  items: NavbarItem[];
  pathname: string | null;
  username?: string;
  onLogout: () => void;
};

export default function DesktopNav({
  items,
  pathname,
  username,
  onLogout,
}: DesktopNavProps) {
  return (
    <Flex display={{ base: "none", md: "flex" }} alignItems="center" gap={4}>
      {items.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          onClick={(e) => handleFaqLinkClick(e, href)}
          aria-label={`Go to ${label}`}
          scroll={
            href.startsWith("/") && !href.includes("#") ? undefined : false
          }
        >
          <Button {...getNavButtonStyles(pathname === href)}>{label}</Button>
        </Link>
      ))}

      {username && <UserMenu username={username} onLogout={onLogout} />}
    </Flex>
  );
}
