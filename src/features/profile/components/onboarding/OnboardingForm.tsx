"use client";

import {
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  VStack,
  FormControl,
  FormLabel,
  Select,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
} from "@chakra-ui/react";
import User from "@/shared/types/user";
import { useOnboardingForm } from "../../hooks/useOnboardingForm";
import AvatarPicker from "./AvatarPicker";
import NumberField from "./NumberField";

export default function OnboardingForm({ user }: { user: User }) {
  const {
    formData,
    avatarPreview,
    canSubmit,
    isSubmitting,
    handleChange,
    handleNumberChange,
    handleWorkoutsChange,
    handleAvatarSelect,
    handleSubmit,
  } = useOnboardingForm(user);

  return (
    <>
      <ModalHeader>Complete Your Profile</ModalHeader>
      <ModalBody>
        <VStack bg={"white"} spacing={4}>
          <AvatarPicker
            name={user.username}
            preview={avatarPreview}
            onSelect={handleAvatarSelect}
          />

          <NumberField
            label="Age"
            name="age"
            min={12}
            max={120}
            value={formData.age}
            onChange={(v) => handleNumberChange("age", v)}
          >
            <NumberInputStepper>
              <NumberIncrementStepper />
              <NumberDecrementStepper />
            </NumberInputStepper>
          </NumberField>

          <NumberField
            label="Weight (kg)"
            name="weight"
            min={30}
            max={300}
            value={formData.weight}
            onChange={(v) => handleNumberChange("weight", v)}
          />

          <NumberField
            label="Height (cm)"
            name="height"
            min={100}
            max={250}
            value={formData.height}
            onChange={(v) => handleNumberChange("height", v)}
          />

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
              onChange={handleWorkoutsChange}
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
          isLoading={isSubmitting}
        >
          Complete Profile
        </Button>
      </ModalFooter>
    </>
  );
}
