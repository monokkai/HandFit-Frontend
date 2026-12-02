"use client";

import { Button } from "@chakra-ui/react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

type ScrollSignInButtonProps = {
  isVisible: boolean;
};

export default function ScrollSignInButton({
  isVisible,
}: ScrollSignInButtonProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: 16, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 16, opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <Button
            as={Link}
            href="/auth"
            size="sm"
            h="36px"
            px={4}
            bg="brand.300"
            color="black"
            borderRadius="full"
            fontWeight="semibold"
            _hover={{ bg: "brand.400" }}
            _active={{ bg: "brand.400" }}
            transition="background-color 0.15s"
          >
            Sign In
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
