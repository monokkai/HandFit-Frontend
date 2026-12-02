import {
  Avatar,
  Box,
  Flex,
  HStack,
  Heading,
  Icon,
  Text,
} from "@chakra-ui/react";
import { FaBullseye, FaRegCalendarAlt } from "react-icons/fa";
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
    <Flex
      direction={{ base: "column", md: "row" }}
      align={{ base: "center", md: "flex-end" }}
      gap={{ base: 3, md: 5 }}
      textAlign={{ base: "center", md: "left" }}
    >
      <Avatar
        size="2xl"
        name={user.username}
        bg="brand.300"
        color="black"
        border="4px solid white"
        boxShadow="0 4px 12px rgba(16, 24, 40, 0.12)"
        mt={{ base: "-64px", md: "-56px" }}
        src={user.avatarUrl || getDicebearAvatarUrl(user.username)}
      />
      <Box pb={{ md: 1 }}>
        <Heading
          as="h1"
          fontSize={{ base: "2xl", md: "3xl" }}
          fontWeight="bold"
          color="gray.900"
          letterSpacing="-0.02em"
          mb={2}
        >
          {user.username}
        </Heading>
        <HStack
          spacing={4}
          flexWrap="wrap"
          justify={{ base: "center", md: "flex-start" }}
          color="gray.500"
          fontSize="sm"
        >
          <HStack spacing={1.5}>
            <Icon as={FaRegCalendarAlt} boxSize={3.5} />
            <Text>Joined on {formatJoinDate(user.createdAt)}</Text>
          </HStack>
          <HStack
            spacing={1.5}
            bg="brand.50"
            color="brand.700"
            px={2.5}
            py={1}
            borderRadius="full"
            fontWeight="medium"
          >
            <Icon as={FaBullseye} boxSize={3} />
            <Text>Goal: {formatTrainingGoal(trainingGoal)}</Text>
          </HStack>
        </HStack>
      </Box>
    </Flex>
  );
}
