import {
  Alert,
  AlertIcon,
  AlertStatus,
  Button,
  Center,
  Text,
  VStack,
} from "@chakra-ui/react";

type AlertWithActionProps = {
  message: string;
  actionLabel: string;
  actionIcon: React.ReactElement;
  onAction: () => void;
  status?: AlertStatus;
  spacing?: number;
  actionSize?: "md" | "lg";
};

export default function AlertWithAction({
  message,
  actionLabel,
  actionIcon,
  onAction,
  status = "error",
  spacing = 4,
  actionSize,
}: AlertWithActionProps) {
  return (
    <Center minH="400px">
      <VStack spacing={spacing}>
        <Alert status={status}>
          <AlertIcon />
          <Text>{message}</Text>
        </Alert>
        <Button
          colorScheme="blue"
          leftIcon={actionIcon}
          onClick={onAction}
          size={actionSize}
        >
          {actionLabel}
        </Button>
      </VStack>
    </Center>
  );
}
