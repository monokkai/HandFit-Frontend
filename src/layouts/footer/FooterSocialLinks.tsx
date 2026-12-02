import { Link as ChakraLink, Stack } from "@chakra-ui/react";
import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";

const socialLinks = [
  { href: "https://github.com/", label: "GitHub", icon: FaGithub },
  { href: "https://x.com/", label: "Twitter", icon: FaTwitter },
  { href: "https://linkedin.com/", label: "LinkedIn", icon: FaLinkedin },
];

type FooterSocialLinksProps = {
  color: string;
};

export default function FooterSocialLinks({ color }: FooterSocialLinksProps) {
  return (
    <Stack direction="row" spacing={6} align="center" justify="center">
      {socialLinks.map(({ href, label, icon: Icon }) => (
        <ChakraLink
          key={label}
          href={href}
          isExternal
          aria-label={label}
          color={color}
          _hover={{ color: "brand.300" }}
        >
          <Icon size="24px" />
        </ChakraLink>
      ))}
    </Stack>
  );
}
