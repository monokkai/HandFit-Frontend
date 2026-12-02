import { Box, Flex, Heading, Icon, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { IconType } from "react-icons";

const MotionBox = motion(Box);

type ValueCardProps = {
  icon: IconType;
  title: string;
  description: string;
  index: number;
};

export default function ValueCard({
  icon,
  title,
  description,
  index,
}: ValueCardProps) {
  return (
    <MotionBox
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: "easeOut" }}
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
          <Icon as={icon} boxSize={5} color="brand.600" />
        </Flex>
        <Heading as="h3" size="md" color="gray.800" mb={2}>
          {title}
        </Heading>
        <Text color="gray.500" lineHeight="tall">
          {description}
        </Text>
      </Box>
    </MotionBox>
  );
}
