"use client";

import {
  Modal,
  ModalContent,
  ModalOverlay,
  ModalProps,
} from "@chakra-ui/react";
import { motion, AnimatePresence } from "framer-motion";

const MotionModalContent = motion(ModalContent);

type AnimatedModalProps = {
  isOpen: boolean;
  onClose: () => void;
  size?: ModalProps["size"];
  children: React.ReactNode;
};

export default function AnimatedModal({
  isOpen,
  onClose,
  size,
  children,
}: AnimatedModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered size={size}>
      <ModalOverlay bg="blackAlpha.600" backdropFilter="blur(10px)" />
      <AnimatePresence>
        {isOpen && (
          <MotionModalContent
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            mx={4}
            bg={"white"}
          >
            {children}
          </MotionModalContent>
        )}
      </AnimatePresence>
    </Modal>
  );
}
