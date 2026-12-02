"use client";

import {
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Box,
  Heading,
  useColorModeValue,
} from "@chakra-ui/react";

type FaqItemProps = {
  question: string;
  answer: string;
};

const textColor = "gray.800";

export default function FaqItem({ question, answer }: FaqItemProps) {
  const borderColor = useColorModeValue("gray.200", "gray.700");
  const buttonBg = useColorModeValue("white", "gray.50");

  return (
    <AccordionItem borderTopWidth="1px" borderColor={borderColor}>
      <Heading as="h2">
        <AccordionButton
          py={4}
          fontSize={{ base: "xl", md: "2xl" }}
          _hover={{ bg: buttonBg }}
          _expanded={{ bg: buttonBg }}
          color={textColor}
        >
          <Box flex="1" textAlign="left" fontWeight="medium">
            {question}
          </Box>
          <AccordionIcon />
        </AccordionButton>
      </Heading>
      <AccordionPanel pb={4} textAlign="left" color={textColor}>
        {answer}
      </AccordionPanel>
    </AccordionItem>
  );
}
