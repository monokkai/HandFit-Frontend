import { Link as ChakraLink } from "@chakra-ui/react";
import Link from "next/link";

type FooterNavLinkProps = {
  href: string;
  color: string;
  children: React.ReactNode;
};

export default function FooterNavLink({
  href,
  color,
  children,
}: FooterNavLinkProps) {
  return (
    <Link href={href} passHref legacyBehavior>
      <ChakraLink
        fontWeight="medium"
        color={color}
        _hover={{ color: "brand.300", textDecoration: "underline" }}
      >
        {children}
      </ChakraLink>
    </Link>
  );
}
