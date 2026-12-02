"use client";
import {
  Box,
  Flex,
  Heading,
  Text,
  Button,
  List,
  ListItem,
  ListIcon,
  Container,
  SimpleGrid,
} from "@chakra-ui/react";
import { FaCheck } from "react-icons/fa";
import { motion } from "framer-motion";
import plans from "../utils/plans";

const MotionBox = motion(Box);

export default function Cards() {
  return (
    <Box
      bg="white"
      minH="100vh"
      pt={{ base: 28, md: 36 }}
      pb={{ base: 16, md: 24 }}
    >
      <Container maxW="5xl" px={{ base: 4, md: 8 }}>
        <MotionBox
          textAlign="center"
          mb={{ base: 12, md: 16 }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <Text
            fontSize="sm"
            fontWeight="extrabold"
            color="gray.500"
            letterSpacing="wider"
            mb={4}
          >
            PRICING
          </Text>
          <Heading
            as="h1"
            fontSize={{ base: "4xl", md: "5xl" }}
            fontWeight="extrabold"
            color="gray.800"
            mb={4}
          >
            Choose your plan
          </Heading>
          <Text
            fontSize={{ base: "md", md: "lg" }}
            color="gray.500"
            maxW="xl"
            mx="auto"
          >
            Start for free and upgrade when you&apos;re ready. Cancel anytime.
          </Text>
        </MotionBox>

        <SimpleGrid
          columns={{ base: 1, md: 2 }}
          spacing={6}
          alignItems="stretch"
        >
          {plans.map((plan, index) => {
            const isPro = plan.isPopular;
            return (
              <MotionBox
                key={plan.id}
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
                  <Heading
                    as="h2"
                    size="md"
                    color={isPro ? "white" : "gray.800"}
                  >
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

                <Text
                  color={isPro ? "gray.400" : "gray.500"}
                  fontSize="sm"
                  mb={6}
                >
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

                <Text
                  fontSize="xs"
                  fontWeight="bold"
                  letterSpacing="wider"
                  color={isPro ? "gray.500" : "gray.400"}
                  mb={4}
                >
                  WHAT&apos;S INCLUDED
                </Text>
                <List spacing={3}>
                  {plan.features.map((feature) => (
                    <ListItem
                      key={feature}
                      display="flex"
                      alignItems="center"
                      fontSize="sm"
                      color={isPro ? "gray.200" : "gray.700"}
                    >
                      <ListIcon
                        as={FaCheck}
                        boxSize={3}
                        color={isPro ? "brand.300" : "brand.500"}
                      />
                      {feature}
                    </ListItem>
                  ))}
                </List>
              </MotionBox>
            );
          })}
        </SimpleGrid>

        <Text textAlign="center" fontSize="sm" color="gray.400" mt={10}>
          Prices include VAT. You can switch or cancel your plan at any time.
        </Text>
      </Container>
    </Box>
  );
}
