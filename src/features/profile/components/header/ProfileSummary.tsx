import { Avatar, Badge, Box, HStack, Heading, Text } from "@chakra-ui/react";
import User from "@/shared/types/user";
import { getDicebearAvatarUrl } from "@/shared/lib/avatar";
import { formatTrainingGoal } from "../../lib/formatTrainingGoal";

type ProfileSummaryProps = {
  user: User;
  trainingGoal: string;
};

const formatJoinDate = (createdAt?: string) => {
  const date = createdAt ? new Date(createdAt.replace(" ", "T")) : null;
  return date && !isNaN(date.getTime()) ? date.toLocaleDateString() : "Unknown";
};

export default function ProfileSummary({
  user,
  trainingGoal,
}: ProfileSummaryProps) {
  return (
    <HStack spacing={{ base: 4, md: 6 }} align="center">
      <Avatar
        size="2xl"
        name={user.username}
        bgGradient="linear(to-r, teal.400, blue.500)"
        color="white"
        boxShadow="md"
        border="4px solid white"
        src={user.avatarUrl || getDicebearAvatarUrl(user.username)}
      />
      <Box>
        <Heading
          size="lg"
          mb={2}
          color="black"
          fontWeight="semibold"
          letterSpacing="-0.5px"
        >
          {user.username}
        </Heading>
        <Text color="gray.500" fontSize="sm" mb={2}>
          Joined on {formatJoinDate(user.createdAt)}
        </Text>
        <Badge
          px={3}
          py={1}
          fontSize="0.85em"
          borderRadius="full"
          color={"blue.600"}
          colorScheme="blue"
          variant="subtle"
          boxShadow="sm"
        >
          Goal: {formatTrainingGoal(trainingGoal)}
        </Badge>
      </Box>
    </HStack>
  );
}
