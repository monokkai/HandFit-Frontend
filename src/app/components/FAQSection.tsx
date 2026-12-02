"use client";

import {
  Box,
  Container,
  Heading,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import faqItems from "../shared/utils/faqItems";
import { useEffect } from "react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

const fadeInUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

export default function FAQSection() {
  const textColor = useColorModeValue("gray.800", "gray.800");
  const headingColor = useColorModeValue("black", "black");
  const itemBorderColor = useColorModeValue("gray.200", "gray.700");
  const accordionButtonHoverBg = useColorModeValue("white", "gray.50");
  const accordionButtonExpandedBg = useColorModeValue("white", "gray.50");

  useEffect(() => {
    if (window.location.hash === "#faq-section") {
      const element = document.getElementById("faq-section");
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <MotionBox
      id="faq-section"
      bg="transparent"
      py={{ base: 16, md: 24 }}
      px={{ base: 4, md: 12 }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeInUp}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <Container maxW="3xl" textAlign="center" mb={16}>
        <Heading as="h2" size="2xl" mb={4} color={headingColor}>
          Questions? Answers.
        </Heading>
        <Text fontSize="xl" color={textColor}>
          Find quick answers to the most common questions about HandFit+.
        </Text>
      </Container>

      <Container maxW="4xl">
        <Accordion allowToggle>
          {faqItems.map((item, index) => (
            <AccordionItem
              key={index}
              borderTopWidth="1px"
              borderColor={itemBorderColor}
            >
              <Heading as="h2">
                <AccordionButton
                  py={4}
                  fontSize={{ base: "xl", md: "2xl" }}
                  _hover={{ bg: accordionButtonHoverBg }}
                  _expanded={{ bg: accordionButtonExpandedBg }}
                  color={textColor}
                >
                  <Box flex="1" textAlign="left" fontWeight="medium">
                    {item.question}
                  </Box>
                  <AccordionIcon />
                </AccordionButton>
              </Heading>
              <AccordionPanel pb={4} textAlign="left" color={textColor}>
                {item.answer}
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </MotionBox>
  );
}
