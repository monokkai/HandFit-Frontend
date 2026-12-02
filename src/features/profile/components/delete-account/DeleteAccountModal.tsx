"use client";

import {
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Text,
  VStack,
  Icon,
  HStack,
  FormControl,
  FormLabel,
} from "@chakra-ui/react";
import { DeleteIcon, WarningIcon } from "@chakra-ui/icons";
import AnimatedModal from "@/shared/components/ui/AnimatedModal";
import PasswordInput from "@/shared/components/ui/PasswordInput";
import { useDeleteAccount } from "../../hooks/useDeleteAccount";

interface DeleteAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const DeleteAccountModal: React.FC<DeleteAccountModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const {
    password,
    setPassword,
    showPassword,
    toggleShowPassword,
    isLoading,
    handleDeleteAccount,
    handleClose,
  } = useDeleteAccount({ onClose, onSuccess });

  return (
    <AnimatedModal isOpen={isOpen} onClose={handleClose}>
      <ModalHeader textAlign="center" color="red.600">
        <Icon as={WarningIcon} mr={2} />
        Confirm Account Deletion
      </ModalHeader>

      <ModalBody>
        <VStack bg={"white"} spacing={4} textAlign="center">
          <Text fontSize="lg" fontWeight="medium">
            Are you sure you want to delete your account?
          </Text>
          <Text color="gray.600" fontSize="sm">
            This action cannot be undone. All your data will be permanently
            deleted.
          </Text>

          <FormControl>
            <FormLabel>Enter your password to confirm</FormLabel>
            <PasswordInput
              toggleSize="sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
              isDisabled={isLoading}
              isVisible={showPassword}
              onToggleVisibility={toggleShowPassword}
            />
          </FormControl>
        </VStack>
      </ModalBody>

      <ModalFooter>
        <HStack spacing={3} width="full" justify="center">
          <Button
            onClick={handleClose}
            variant="outline"
            flex={1}
            isDisabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleDeleteAccount}
            colorScheme="red"
            flex={1}
            isLoading={isLoading}
            isDisabled={!password}
            leftIcon={<DeleteIcon />}
          >
            Delete Account
          </Button>
        </HStack>
      </ModalFooter>
    </AnimatedModal>
  );
};

export default DeleteAccountModal;
