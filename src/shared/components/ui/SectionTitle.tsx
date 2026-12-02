import { Heading } from "@chakra-ui/react";

export default function SectionTitle({ children }: { children: string }) {
  return (
    <Heading
      as="h2"
      fontSize="lg"
      fontWeight="semibold"
      color="gray.800"
      letterSpacing="-0.01em"
      mb={5}
    >
      {children}
    </Heading>
  );
}
