import {
  Container,
  VStack,
  Heading,
  Text,
  SimpleGrid,
  Icon,
  Box,
  Flex,
  Button,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import Link from "next/link";
import values from "./utils/values";

const MotionBox = motion(Box);

export default function ValuesSection() {
  return (
    <Box bg="white" py={{ base: 16, md: 28 }}>
      <Container maxW="container.xl" px={{ base: 4, md: 8 }}>
        <VStack spacing={4} textAlign="center" mb={{ base: 10, md: 16 }}>
          <Text
            fontSize="sm"
            fontWeight="extrabold"
            letterSpacing="wider"
            color="gray.500"
          >
            WHAT WE STAND FOR
          </Text>
          <Heading
            as="h2"
            fontSize={{ base: "3xl", md: "4xl" }}
            fontWeight="extrabold"
            color="gray.800"
          >
            Our core values
          </Heading>
          <Text color="gray.500" fontSize="lg" maxW="2xl">
            These principles guide everything we do at HandFit+
          </Text>
        </VStack>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
          {values.map((value, index) => (
            <MotionBox
              key={value.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.3,
                delay: index * 0.05,
                ease: "easeOut",
              }}
            >
              <Box
                h="full"
                p={7}
                bg="white"
                border="1px solid"
                borderColor="gray.200"
                borderRadius="2xl"
                transition="border-color 0.15s, box-shadow 0.15s"
                _hover={{ borderColor: "gray.300", boxShadow: "md" }}
              >
                <Flex
                  w={12}
                  h={12}
                  mb={5}
                  align="center"
                  justify="center"
                  borderRadius="xl"
                  bg="brand.50"
                >
                  <Icon as={value.icon} boxSize={5} color="brand.600" />
                </Flex>
                <Heading as="h3" size="md" color="gray.800" mb={2}>
                  {value.title}
                </Heading>
                <Text color="gray.500" lineHeight="tall">
                  {value.description}
                </Text>
              </Box>
            </MotionBox>
          ))}
        </SimpleGrid>

        <Flex
          mt={{ base: 16, md: 24 }}
          p={{ base: 8, md: 12 }}
          bg="gray.900"
          borderRadius="3xl"
          direction={{ base: "column", md: "row" }}
          align={{ base: "flex-start", md: "center" }}
          justify="space-between"
          gap={6}
        >
          <Box>
            <Heading
              as="h2"
              fontSize={{ base: "2xl", md: "3xl" }}
              color="white"
              mb={2}
            >
              Ready to start your journey?
            </Heading>
            <Text color="gray.400" fontSize="lg">
              Join HandFit today, the first plan is free.
            </Text>
          </Box>
          <Button
            as={Link}
            href="/auth"
            size="lg"
            bg="brand.300"
            color="black"
            borderRadius={30}
            px={8}
            flexShrink={0}
            _hover={{ bg: "brand.400" }}
          >
            Get started
          </Button>
        </Flex>
      </Container>
    </Box>
  );
}
