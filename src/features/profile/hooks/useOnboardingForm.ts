import { useState } from "react";
import { useToast } from "@chakra-ui/react";
import User from "@/shared/types/user";
import { getErrorMessage } from "../api/profileService";
import { useCreateProfile } from "./useProfile";

export type OnboardingValues = {
  age: number;
  weight: number;
  height: number;
  sex: string;
  trainingGoal: string;
  workoutsPerWeek: number;
};

const initialValues: OnboardingValues = {
  age: 0,
  weight: 0,
  height: 0,
  sex: "",
  trainingGoal: "",
  workoutsPerWeek: 3,
};

export function useOnboardingForm(user: User) {
  const toast = useToast();
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [formData, setFormData] = useState<OnboardingValues>(initialValues);
  const createProfile = useCreateProfile();

  const canSubmit =
    formData.age > 0 &&
    formData.weight > 0 &&
    formData.height > 0 &&
    !!formData.sex &&
    !!formData.trainingGoal;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNumberChange = (name: keyof OnboardingValues, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: Number(value) || 0 }));
  };

  const handleWorkoutsChange = (value: number) => {
    setFormData((prev) => ({ ...prev, workoutsPerWeek: value }));
  };

  const handleAvatarSelect = (file: File) => {
    setAvatarFile(file);
    const reader = new FileReader();
    reader.onload = () => setAvatarPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    const now = new Date().toISOString();

    createProfile.mutate(
      {
        avatarFile,
        payload: {
          ...formData,
          userId: user.id,
          goal: formData.trainingGoal || "Not Set",
          currentStreak: 0,
          longestStreak: 0,
          totalWorkouts: 0,
          createdAt: now,
          updatedAt: now,
        },
      },
      {
        onSuccess: () =>
          toast({ title: "Profile created successfully", status: "success" }),
        onError: (err) =>
          toast({
            title: "Error creating profile",
            status: "error",
            description: getErrorMessage(err) || "Please try again",
          }),
      },
    );
  };

  return {
    formData,
    avatarPreview,
    canSubmit,
    isSubmitting: createProfile.isPending,
    handleChange,
    handleNumberChange,
    handleWorkoutsChange,
    handleAvatarSelect,
    handleSubmit,
  };
}
