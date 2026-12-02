"use client";

import { Box, Checkbox, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import Link from "next/link";

const MotionBox = motion(Box);

export default function PrivacyConsent() {
  return (
    <MotionBox display="flex" gap={2} flexDirection="row">
      <Checkbox borderColor={"gray.400"} />
      <Text color="gray.500">
        I agree with{" "}
        <Link href="/docs/privacy.pdf" className="text-gray-500 underline">
          privacy policy
        </Link>{" "}
        politics
      </Text>
    </MotionBox>
  );
}
