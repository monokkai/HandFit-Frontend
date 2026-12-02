import { Box, Button, Flex, Heading, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { Plan } from "../data/plans";
import PlanFeatureList from "./PlanFeatureList";

const MotionBox = motion(Box);

type PlanCardProps = {
  plan: Plan;
  index: number;
};

export default function PlanCard({ plan, index }: PlanCardProps) {
  const isPro = plan.isPopular;

  return (
    <MotionBox
      position="relative"
      display="flex"
      flexDirection="column"
      p={{ base: 6, md: 8 }}
      rounded="3xl"
      bg={isPro ? "gray.900" : "white"}
      border="1px solid"
      borderColor={isPro ? "gray.900" : "gray.200"}
      boxShadow={isPro ? "xl" : "sm"}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
        delay: 0.05 + index * 0.05,
        ease: "easeOut",
      }}
    >
      <Flex justify="space-between" align="center" mb={2}>
        <Heading as="h2" size="md" color={isPro ? "white" : "gray.800"}>
          {plan.title}
        </Heading>
        {isPro && (
          <Box
            bg="brand.300"
            color="black"
            fontSize="xs"
            fontWeight="bold"
            px={3}
            py={1}
            rounded="full"
          >
            Most popular
          </Box>
        )}
      </Flex>

      <Text color={isPro ? "gray.400" : "gray.500"} fontSize="sm" mb={6}>
        {plan.description}
      </Text>

      <Flex align="baseline" gap={1} mb={6}>
        <Text
          fontSize={{ base: "4xl", md: "5xl" }}
          fontWeight="extrabold"
          lineHeight="1"
          color={isPro ? "white" : "gray.800"}
        >
          {plan.price}€
        </Text>
        <Text color={isPro ? "gray.400" : "gray.500"}>/month</Text>
      </Flex>

      <Button
        size="lg"
        width="full"
        borderRadius={30}
        mb={8}
        bg={isPro ? "brand.300" : "white"}
        color="black"
        border="1px solid"
        borderColor={isPro ? "brand.300" : "gray.300"}
        _hover={{
          bg: isPro ? "brand.400" : "gray.50",
          borderColor: isPro ? "brand.400" : "gray.400",
        }}
        _active={{ transform: "scale(0.98)" }}
        transition="background-color 0.15s, border-color 0.15s, transform 0.1s"
        onClick={() => console.log(`Subscribing to ${plan.title}`)}
      >
        {plan.id === "free" ? "Get started" : "Subscribe now"}
      </Button>

      <PlanFeatureList features={plan.features} isHighlighted={isPro} />
    </MotionBox>
  );
}
