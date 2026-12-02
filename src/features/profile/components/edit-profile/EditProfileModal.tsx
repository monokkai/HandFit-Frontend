"use client";

import {
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  VStack,
  HStack,
  FormControl,
  FormLabel,
  Input,
} from "@chakra-ui/react";
import AnimatedModal from "@/shared/components/ui/AnimatedModal";
import PasswordInput from "@/shared/components/ui/PasswordInput";
import { AccountUser } from "../../api/accountApi";
import { useEditProfile } from "../../hooks/useEditProfile";
import EditableAvatar from "./EditableAvatar";

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: AccountUser;
  onUpdate: (updatedUser: Partial<AccountUser>) => void;
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
  user,
  onUpdate,
}) => {
  const {
    formData,
    avatarPreview,
    isLoading,
    handleAvatarSelect,
    handleInputChange,
    handleSubmit,
  } = useEditProfile({ user, onUpdate, onClose });

  return (
    <AnimatedModal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalHeader textAlign="center">Edit Profile</ModalHeader>

      <ModalBody>
        <VStack bg={"white"} spacing={6}>
          <FormControl textAlign="center">
            <FormLabel>Profile Picture</FormLabel>
            <EditableAvatar
              name={formData.username}
              src={avatarPreview || user.avatarUrl}
              onSelect={handleAvatarSelect}
            />
          </FormControl>

          <FormControl>
            <FormLabel>Username</FormLabel>
            <Input
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              placeholder="Enter your username"
            />
          </FormControl>

          <FormControl>
            <FormLabel>Email</FormLabel>
            <Input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
            />
          </FormControl>

          <FormControl>
            <FormLabel>New Password</FormLabel>
            <PasswordInput
              toggleSize="sm"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Enter new password"
            />
          </FormControl>

          <FormControl>
            <FormLabel>Confirm Password</FormLabel>
            <PasswordInput
              toggleSize="sm"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              placeholder="Confirm new password"
            />
          </FormControl>
        </VStack>
      </ModalBody>

      <ModalFooter>
        <HStack spacing={3} width="full">
          <Button
            onClick={onClose}
            variant="outline"
            flex={1}
            isDisabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            colorScheme="blue"
            flex={1}
            isLoading={isLoading}
            onClick={handleSubmit}
          >
            Save Changes
          </Button>
        </HStack>
      </ModalFooter>
    </AnimatedModal>
  );
};

export default EditProfileModal;
