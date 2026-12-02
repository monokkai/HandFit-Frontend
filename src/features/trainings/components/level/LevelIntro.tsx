import { Badge, Button, Heading, HStack, Text, VStack } from "@chakra-ui/react";
import { FaArrowLeft } from "react-icons/fa";
import { ILevel } from "../../types";

type LevelIntroProps = {
  level: ILevel;
  onBack: () => void;
};

export default function LevelIntro({ level, onBack }: LevelIntroProps) {
  return (
    <>
      <HStack mb={6}>
        <Button leftIcon={<FaArrowLeft />} variant="ghost" onClick={onBack}>
          Back
        </Button>
      </HStack>

      <VStack spacing={6} align="start" mb={8}>
        <Heading size="xl" color="blue.600">
          {level.title}
        </Heading>
        <Text color="gray.600" fontSize="lg">
          {level.description}
        </Text>
        <Badge colorScheme="purple" fontSize="md" px={3} py={1}>
          {level.required_xp} XP Required
        </Badge>
      </VStack>
    </>
  );
}
