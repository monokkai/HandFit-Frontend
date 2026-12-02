import { Button, Text, VStack } from "@chakra-ui/react";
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
    <VStack spacing={3} align="stretch">
      <Button
        colorScheme="blue"
        variant="outline"
        size="md"
        borderRadius={10}
        onClick={onEdit}
      >
        <Text align={"center"} px={3}>
          <EditIcon /> Edit Profile
        </Text>
      </Button>
      <Button
        bg={"red.300"}
        _hover={{
          bg: "red.500",
        }}
        variant="solid"
        size="md"
        borderRadius={10}
        onClick={onDelete}
      >
        <Text align={"center"} px={3}>
          <DeleteIcon /> Delete Account
        </Text>
      </Button>
    </VStack>
  );
}
