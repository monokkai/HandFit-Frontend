"use client";

import { useState, useRef } from "react";
import { useAuth } from "../shared/context/authContext";
import User from "../shared/interfaces/IUser";
import { useCreateProfile, useProfile } from "../shared/hooks/useProfile";
import { getErrorMessage } from "../shared/api/profileService";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  VStack,
  FormControl,
  FormLabel,
  Select,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  useToast,
  Avatar,
  Input,
  HStack,
  Text,
  Box,
} from "@chakra-ui/react";

type FormValues = {
  age: number;
  weight: number;
  height: number;
  sex: string;
  trainingGoal: string;
  workoutsPerWeek: number;
};

const initialValues: FormValues = {
  age: 0,
  weight: 0,
  height: 0,
  sex: "",
  trainingGoal: "",
  workoutsPerWeek: 3,
};

const OnboardingPopup = () => {
  const { user } = useAuth();
  const { data: profile, isSuccess } = useProfile(user?.id);
  const [dismissed, setDismissed] = useState(false);

  const isOpen = !user && isSuccess && profile === null && !dismissed;

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => setDismissed(true)}
      closeOnOverlayClick={false}
      size="xl"
    >
      <ModalOverlay />
      <ModalContent bg={"white"}>
        {user && <OnboardingForm user={user} />}
      </ModalContent>
    </Modal>
  );
};

const OnboardingForm = ({ user }: { user: User }) => {
  const toast = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormValues>(initialValues);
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

  const handleNumberChange = (name: keyof FormValues, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: Number(value) || 0 }));
  };

  const handleAvatarClick = () => fileInputRef.current?.click();

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onload = () => setAvatarPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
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

  return (
    <>
      <ModalHeader>Complete Your Profile</ModalHeader>
      <ModalBody>
        <VStack bg={"white"} spacing={4}>
          <FormControl>
            <FormLabel>Profile Picture</FormLabel>
            <HStack spacing={4}>
              <Box position="relative">
                <Avatar
                  size="xl"
                  name={user.username}
                  src={avatarPreview || undefined}
                  cursor="pointer"
                  onClick={handleAvatarClick}
                  _hover={{ opacity: 0.8 }}
                  bg="gray.200"
                />
                <Input
                  ref={fileInputRef}
                  type="file"
                  display="none"
                  accept="image/*"
                  onChange={handleAvatarChange}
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

          <FormControl isRequired>
            <FormLabel>Age</FormLabel>
            <NumberInput
              min={12}
              max={120}
              value={formData.age}
              onChange={(v) => handleNumberChange("age", v)}
            >
              <NumberInputField name="age" />
              <NumberInputStepper>
                <NumberIncrementStepper />
                <NumberDecrementStepper />
              </NumberInputStepper>
            </NumberInput>
          </FormControl>

          <FormControl isRequired>
            <FormLabel>Weight (kg)</FormLabel>
            <NumberInput
              min={30}
              max={300}
              value={formData.weight}
              onChange={(v) => handleNumberChange("weight", v)}
            >
              <NumberInputField name="weight" />
            </NumberInput>
          </FormControl>

          <FormControl isRequired>
            <FormLabel>Height (cm)</FormLabel>
            <NumberInput
              min={100}
              max={250}
              value={formData.height}
              onChange={(v) => handleNumberChange("height", v)}
            >
              <NumberInputField name="height" />
            </NumberInput>
          </FormControl>

          <FormControl isRequired>
            <FormLabel>Sex</FormLabel>
            <Select name="sex" value={formData.sex} onChange={handleChange}>
              <option value="">Select sex</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </Select>
          </FormControl>

          <FormControl isRequired>
            <FormLabel>Training Goal</FormLabel>
            <Select
              name="trainingGoal"
              value={formData.trainingGoal}
              onChange={handleChange}
            >
              <option value="">Select goal</option>
              <option value="WeightGain">Weight Gain</option>
              <option value="WeightLoss">Weight Loss</option>
              <option value="Cardio">Cardio</option>
            </Select>
          </FormControl>

          <FormControl isRequired>
            <FormLabel>Workouts per Week: {formData.workoutsPerWeek}</FormLabel>
            <Slider
              min={1}
              max={20}
              value={formData.workoutsPerWeek}
              onChange={(v) =>
                setFormData((prev) => ({ ...prev, workoutsPerWeek: v }))
              }
            >
              <SliderTrack>
                <SliderFilledTrack />
              </SliderTrack>
              <SliderThumb />
            </Slider>
          </FormControl>
        </VStack>
      </ModalBody>
      <ModalFooter>
        <Button
          colorScheme="blue"
          onClick={handleSubmit}
          isDisabled={!canSubmit}
          isLoading={createProfile.isPending}
        >
          Complete Profile
        </Button>
      </ModalFooter>
    </>
  );
};

export default OnboardingPopup;
