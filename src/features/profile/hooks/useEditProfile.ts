import { useState } from "react";
import { useToast } from "@chakra-ui/react";
import {
  AccountUser,
  updateAccount,
  UpdateAccountPayload,
  uploadAccountAvatar,
} from "../api/accountApi";
import { getErrorMessage } from "../api/profileService";

type UseEditProfileOptions = {
  user: AccountUser;
  onUpdate: (updatedUser: Partial<AccountUser>) => void;
  onClose: () => void;
};


export function useEditProfile({
  user,
  onUpdate,
  onClose,
}: UseEditProfileOptions) {
  const [formData, setFormData] = useState({
    username: user.username,
    email: user.email,
    password: "",
    confirmPassword: "",
  });
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState(user.avatarUrl || "");
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleAvatarSelect = (file: File) => {
    setAvatarFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      setAvatarPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    if (formData.password && formData.password !== formData.confirmPassword) {
      toast({
        title: "Passwords don't match",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      setIsLoading(false);
      return;
    }

    try {
      let newAvatarUrl = user.avatarUrl;
      if (avatarFile) {
        newAvatarUrl = await uploadAccountAvatar(avatarFile);
      }

      const updateData: UpdateAccountPayload = {
        username: formData.username,
        email: formData.email,
        ...(newAvatarUrl && { avatarUrl: newAvatarUrl }),
        ...(formData.password && {
          password: formData.password,
          confirmPassword: formData.confirmPassword,
        }),
      };

      const data = await updateAccount(updateData);

      onUpdate(data.user || data);
      onClose();

      toast({
        title: "Profile updated successfully",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (error: unknown) {
      toast({
        title: "Error updating profile",
        description: getErrorMessage(error) || "Please try again",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    formData,
    avatarPreview,
    isLoading,
    handleAvatarSelect,
    handleInputChange,
    handleSubmit,
  };
}
