import { useState } from "react";
import { useToast } from "@chakra-ui/react";
import { deleteAccount } from "../api/accountApi";

type UseDeleteAccountOptions = {
  onClose: () => void;
  onSuccess?: () => void;
};

export function useDeleteAccount({
  onClose,
  onSuccess,
}: UseDeleteAccountOptions) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleDeleteAccount = async () => {
    console.log("🚀 Sending delete account request...");
    if (!password) {
      toast({
        title: "Password required",
        description: "Please enter your password to confirm account deletion",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setIsLoading(true);

    try {
      await deleteAccount(password);

      toast({
        title: "Account deleted successfully",
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      localStorage.removeItem("token");

      if (onSuccess) {
        onSuccess();
      }

      window.location.href = "/";
    } catch (error: any) {
      console.error("Delete account error:", error);

      toast({
        title: "Error deleting account",
        description: error.response?.data?.message || "Please try again",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setPassword("");
    setShowPassword(false);
    onClose();
  };

  return {
    password,
    setPassword,
    showPassword,
    toggleShowPassword: () => setShowPassword(!showPassword),
    isLoading,
    handleDeleteAccount,
    handleClose,
  };
}
