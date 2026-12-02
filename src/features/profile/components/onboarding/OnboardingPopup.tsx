"use client";

import { useState } from "react";
import { Modal, ModalOverlay, ModalContent } from "@chakra-ui/react";
import { useAuth } from "@/features/auth/context/AuthProvider";
import { useProfile } from "../../hooks/useProfile";
import OnboardingForm from "./OnboardingForm";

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

export default OnboardingPopup;
