import { Box } from "@chakra-ui/react";
import Link from "next/link";

type DrawerNavLinkProps = {
  href: string;
  isActive: boolean;
  onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  icon?: React.ReactNode;
  children: React.ReactNode;
};

export default function DrawerNavLink({
  href,
  isActive,
  onClick,
  icon,
  children,
}: DrawerNavLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      style={{
        position: "relative",
        padding: "4px 0",
        width: "100%",
        color: isActive ? "black" : "#4A5568",
        fontWeight: isActive ? "bold" : "normal",
        ...(icon && { display: "flex", alignItems: "center", gap: "8px" }),
      }}
    >
      {icon}
      {children}
      {isActive && (
        <Box
          position="absolute"
          bottom="-2px"
          left="0"
          width="4px"
          height="4px"
          borderRadius="full"
          bg="black"
        />
      )}
    </Link>
  );
}
