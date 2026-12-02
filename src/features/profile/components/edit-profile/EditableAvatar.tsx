import { useRef } from "react";
import { Avatar, Box, IconButton, Input } from "@chakra-ui/react";
import { EditIcon } from "@chakra-ui/icons";

type EditableAvatarProps = {
  name: string;
  src?: string;
  onSelect: (file: File) => void;
};

export default function EditableAvatar({
  name,
  src,
  onSelect,
}: EditableAvatarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const openFilePicker = () => fileInputRef.current?.click();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onSelect(file);
  };

  return (
    <Box position="relative" display="inline-block">
      <Avatar
        size="xl"
        name={name}
        src={src}
        cursor="pointer"
        onClick={openFilePicker}
      />
      <IconButton
        aria-label="Change avatar"
        icon={<EditIcon />}
        size="sm"
        position="absolute"
        bottom={0}
        right={0}
        borderRadius="full"
        onClick={openFilePicker}
      />
      <Input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        display="none"
      />
    </Box>
  );
}
