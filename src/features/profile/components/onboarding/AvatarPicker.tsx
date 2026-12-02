import { useRef } from "react";
import {
  Avatar,
  Box,
  FormControl,
  FormLabel,
  HStack,
  Input,
  Text,
} from "@chakra-ui/react";

type AvatarPickerProps = {
  name: string;
  preview: string | null;
  onSelect: (file: File) => void;
};

export default function AvatarPicker({
  name,
  preview,
  onSelect,
}: AvatarPickerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onSelect(file);
  };

  return (
    <FormControl>
      <FormLabel>Profile Picture</FormLabel>
      <HStack spacing={4}>
        <Box position="relative">
          <Avatar
            size="xl"
            name={name}
            src={preview || undefined}
            cursor="pointer"
            onClick={() => fileInputRef.current?.click()}
            _hover={{ opacity: 0.8 }}
            bg="gray.200"
          />
          <Input
            ref={fileInputRef}
            type="file"
            display="none"
            accept="image/*"
            onChange={handleChange}
          />
        </Box>
        <Box>
          <Text fontSize="sm" color="gray.600">
            Click on the avatar to upload a photo
          </Text>
          <Text fontSize="xs" color="gray.500">
            JPG, PNG, GIF (max 5MB)
          </Text>
        </Box>
      </HStack>
    </FormControl>
  );
}
