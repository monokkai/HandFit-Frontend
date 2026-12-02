"use client";

import { Button } from "@chakra-ui/react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { signInHover } from "./navStyles";

type ScrollSignInButtonProps = {
  isVisible: boolean;
  pathname: string | null;
};

export default function ScrollSignInButton({
  isVisible,
  pathname,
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
            bg={pathname === "/login" ? "brand.400" : "brand.300"}
            color="black"
            _hover={{ bg: "gray.100", ...signInHover }}
            borderRadius={20}
          >
            <Link href="/auth" passHref>
              Sign In
            </Link>
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
