import { Button, Stack } from "@chakra-ui/react";
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";

type ProfileActionsProps = {
  onEdit: () => void;
  onDelete: () => void;
};

export default function ProfileActions({
  onEdit,
  onDelete,
}: ProfileActionsProps) {
  return (
    <Stack
      direction={{ base: "column", sm: "row" }}
      spacing={3}
      w={{ base: "full", md: "auto" }}
    >
      <Button
        leftIcon={<EditIcon />}
        size="md"
        bg="gray.900"
        color="white"
        borderRadius="full"
        px={5}
        _hover={{ bg: "gray.700" }}
        onClick={onEdit}
      >
        Edit Profile
      </Button>
      <Button
        leftIcon={<DeleteIcon />}
        size="md"
        variant="outline"
        color="red.500"
        borderColor="red.200"
        borderRadius="full"
        px={5}
        _hover={{ bg: "red.50", borderColor: "red.300" }}
        onClick={onDelete}
      >
        Delete Account
      </Button>
    </Stack>
  );
}
