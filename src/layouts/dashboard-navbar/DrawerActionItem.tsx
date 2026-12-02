import { Box, Text } from "@chakra-ui/react";

type DrawerActionItemProps = {
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
  color?: string;
  hoverBg?: string;
};

export default function DrawerActionItem({
  label,
  onClick,
  icon,
  color = "black",
  hoverBg = "gray.100",
}: DrawerActionItemProps) {
  return (
    <Box
      as="button"
      textAlign="left"
      onClick={onClick}
      py={2}
      px={4}
      borderRadius="md"
      _hover={{ bg: hoverBg }}
      {...(icon && { display: "flex", alignItems: "center", gap: 3 })}
      color={color}
    >
      {icon}
      <Text fontSize="md" color={color}>
        {label}
      </Text>
    </Box>
  );
}
