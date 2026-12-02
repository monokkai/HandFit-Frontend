"use client";

import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Stack,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import PasswordInput from "@/shared/components/ui/PasswordInput";
import { authContainerVariants, authItemVariants } from "../animations";
import { useLoginForm } from "../hooks/useLoginForm";
import AuthHeader from "./AuthHeader";
import AuthCard from "./AuthCard";
import SocialLoginButtons from "./SocialLoginButtons";

const MotionBox = motion(Box);
const MotionStack = motion(Stack);
const MotionText = motion(Text);

const inputFocus = {
  borderColor: "brand.400",
  boxShadow: "0 0 0 1px var(--chakra-colors-brand-400)",
};

const LoginForm: React.FC = () => {
  const errorColor = useColorModeValue("red.500", "red.300");
  const { formData, error, isSubmitting, handleChange, handleSubmit } =
    useLoginForm();

  return (
    <MotionStack
      spacing="8"
      variants={authContainerVariants}
      initial="hidden"
      animate="visible"
    >
      <AuthHeader
        title="Welcome to HandFit"
        subtitle="Sign in to continue your fitness journey"
        headingColor="black"
        subtitleColor="black"
      />

      <AuthCard boxShadow="none" borderColor="gray.300">
        <form onSubmit={handleSubmit}>
          <Stack spacing="6">
            <Stack spacing="5">
              <MotionBox variants={authItemVariants}>
                <FormControl isInvalid={!!error}>
                  <FormLabel htmlFor="email" color="black">
                    Email
                  </FormLabel>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    size="lg"
                    borderRadius="xl"
                    _focus={inputFocus}
                    value={formData.email}
                    onChange={handleChange}
                  />
                </FormControl>
              </MotionBox>

              <MotionBox variants={authItemVariants}>
                <FormControl isInvalid={!!error}>
                  <FormLabel htmlFor="password" color="black">
                    Password
                  </FormLabel>
                  <PasswordInput
                    groupSize="lg"
                    id="password"
                    placeholder="••••••••"
                    borderRadius="xl"
                    _focus={inputFocus}
                    value={formData.password}
                    onChange={handleChange}
                  />
                </FormControl>
              </MotionBox>
            </Stack>

            {error && (
              <Text color={errorColor} textAlign="center" fontSize="sm">
                {error}
              </Text>
            )}

            <MotionBox variants={authItemVariants}>
              <Button
                type="submit"
                size="lg"
                colorScheme="brand"
                borderRadius="xl"
                width="100%"
                _hover={{
                  bg: "brand.400",
                  boxShadow: "0 0 12px rgba(170, 255, 3, 0.7)",
                }}
                isLoading={isSubmitting}
                loadingText="Signing in..."
              >
                Sign In
              </Button>
            </MotionBox>
          </Stack>
        </form>

        <SocialLoginButtons
          dividerTextColor="black"
          buttonColor="black"
          buttonHover={{ bg: "gray.50", borderColor: "brand.400" }}
        />
      </AuthCard>

      <MotionText
        textAlign="center"
        color="black"
        variants={authItemVariants}
        whileHover={{ scale: 1.02 }}
      >
        Don&apos;t have an account?{" "}
        <Button
          as="a"
          href="/signup"
          variant="link"
          color="brand.400"
          _hover={{ color: "brand.500" }}
        >
          Sign up
        </Button>
      </MotionText>
    </MotionStack>
  );
};

export default LoginForm;
