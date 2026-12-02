"use client";

import { Container } from "@chakra-ui/react";

type AuthPageContainerProps = {
  color?: string;
  children: React.ReactNode;
};

export default function AuthPageContainer({
  color,
  children,
}: AuthPageContainerProps) {
  return (
    <Container
      maxW="lg"
      py={{ base: "12", md: "24" }}
      px={{ base: "0", sm: "8" }}
      color={color}
    >
      {children}
    </Container>
  );
}
