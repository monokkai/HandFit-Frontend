export const ghostHover = {
  bg: "transparent",
  transform: "translateY(-1px)",
  textShadow: "0 0 8px rgba(0, 0, 0, 0.2)",
};

export const signInHover = {
  transform: "translateY(-1px)",
  boxShadow: "0 0 20px rgba(170, 255, 3, 0.3)",
};

export const getNavButtonStyles = (isActive: boolean) => ({
  variant: "ghost",
  color: "black",
  _hover: ghostHover,
  _before: isActive
    ? {
        content: '""',
        position: "absolute",
        bottom: "-4px",
        left: "50%",
        transform: "translateX(-50%)",
        width: "4px",
        height: "4px",
        borderRadius: "full",
        bg: "black",
        boxShadow: "0 0 8px rgba(0, 0, 0, 0.2)",
      }
    : undefined,
});
