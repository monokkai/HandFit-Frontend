export const iconButtonHover = { bg: "blackAlpha.100" };

export const getNavLinkStyles = (isActive: boolean) => ({
  size: "sm",
  px: 4,
  borderRadius: "full",
  fontWeight: isActive ? "semibold" : "medium",
  color: isActive ? "gray.900" : "gray.600",
  bg: isActive ? "" : "transparent",
  _hover: {
    color: "gray.900",
  },
  _active: { bg: "blackAlpha.100" },
});
