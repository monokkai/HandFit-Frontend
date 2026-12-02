import { Center, Spinner, Text, VStack } from "@chakra-ui/react";

type LoadingStateProps = {
  text?: string;
};

export default function LoadingState({ text }: LoadingStateProps) {
  if (!text) {
    return (
      <Center minH="400px">
        <Spinner size="xl" color="blue.500" />
      </Center>
    );
  }

  return (
    <Center minH="400px">
      <VStack spacing={4}>
        <Spinner size="xl" color="blue.500" />
        <Text color="gray.600">{text}</Text>
      </VStack>
    </Center>
  );
}
