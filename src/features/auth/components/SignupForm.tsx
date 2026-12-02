"use client";

import {
  Box,
  Button,
  Input,
  Stack,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import Link from "next/link";
import { motion } from "framer-motion";
import PasswordInput from "@/shared/components/ui/PasswordInput";
import { authContainerVariants, authItemVariants } from "../animations";
import { useSignupForm } from "../hooks/useSignupForm";
import AuthHeader from "./AuthHeader";
import AuthCard from "./AuthCard";
import SignupField from "./SignupField";
import PrivacyConsent from "./PrivacyConsent";
import SocialLoginButtons from "./SocialLoginButtons";

const MotionBox = motion(Box);
const MotionStack = motion(Stack);
const MotionText = motion(Text);

const inputStyles = {
  borderRadius: "xl",
  borderColor: "gray.200",
  _focus: {
    borderColor: "blue.500",
    boxShadow: "0 0 0 1px var(--chakra-colors-blue-500)",
  },
};

const SignupForm: React.FC = () => {
  const {
    username,
    email,
    password,
    showPassword,
    errors,
    isSubmitting,
    toggleShowPassword,
    handleChange,
    handleSubmit,
  } = useSignupForm();

  const borderColor = useColorModeValue("gray.200", "gray.300");
  const textColor = useColorModeValue("gray.800", "black");
  const headingColor = useColorModeValue("gray.800", "black");
  const errorColor = useColorModeValue("red.500", "red.300");

  return (
    <MotionStack
      spacing="8"
      variants={authContainerVariants}
      initial="hidden"
      animate="visible"
      color={"black"}
    >
      <AuthHeader
        title="Create Your Account"
        subtitle="Join HandFit to start your fitness journey"
        headingColor={headingColor}
        subtitleColor="black"
      />

      <AuthCard boxShadow="lg" borderColor={borderColor}>
        <form onSubmit={handleSubmit}>
          <Stack spacing="6">
            <Stack spacing="5">
              <SignupField
                id="username"
                label="Username"
                error={errors.username}
                labelColor={textColor}
                errorColor={errorColor}
              >
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  size="lg"
                  {...inputStyles}
                  value={username}
                  onChange={handleChange}
                />
              </SignupField>

              <SignupField
                id="email"
                label="Email"
                error={errors.email}
                labelColor={textColor}
                errorColor={errorColor}
              >
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  size="lg"
                  {...inputStyles}
                  value={email}
                  onChange={handleChange}
                />
              </SignupField>

              <SignupField
                id="password"
                label="Password"
                error={errors.password}
                labelColor={textColor}
                errorColor={errorColor}
              >
                <PasswordInput
                  groupSize="lg"
                  id="password"
                  placeholder="Create a password"
                  {...inputStyles}
                  value={password}
                  onChange={handleChange}
                  isVisible={showPassword}
                  onToggleVisibility={toggleShowPassword}
                />
              </SignupField>
            </Stack>

            <PrivacyConsent />

            <MotionBox variants={authItemVariants}>
              <Button
                type="submit"
                size="lg"
                colorScheme="blue"
                borderRadius="xl"
                width="100%"
                _hover={{ bg: "blue.600" }}
                isLoading={isSubmitting}
                loadingText="Creating account..."
              >
                Create Account
              </Button>
            </MotionBox>
          </Stack>
        </form>

        <SocialLoginButtons
          dividerTextColor="gray.500"
          buttonColor={textColor}
          buttonHover={{ bg: "gray.100" }}
        />
      </AuthCard>

      <MotionText
        textAlign="center"
        color={textColor}
        variants={authItemVariants}
        whileHover={{ scale: 1.02 }}
      >
        Already have an account?{" "}
        <Link href="/auth" passHref>
          <Button
            variant="link"
            color="blue.500"
            _hover={{ color: "blue.600" }}
          >
            Sign in
          </Button>
        </Link>
      </MotionText>
    </MotionStack>
  );
};

export default SignupForm;
