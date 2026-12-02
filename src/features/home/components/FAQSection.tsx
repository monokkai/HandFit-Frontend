"use client";

import { Box, Container, Heading, Accordion, Text } from "@chakra-ui/react";
import { useEffect } from "react";
import { motion } from "framer-motion";
import faqItems from "../data/faqItems";
import FaqItem from "./FaqItem";

const MotionBox = motion(Box);

const fadeInUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

export default function FAQSection() {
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
        <Heading as="h2" size="2xl" mb={4} color="black">
          Questions? Answers.
        </Heading>
        <Text fontSize="xl" color="gray.800">
          Find quick answers to the most common questions about HandFit+.
        </Text>
      </Container>

      <Container maxW="4xl">
        <Accordion allowToggle>
          {faqItems.map((item) => (
            <FaqItem
              key={item.question}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </Accordion>
      </Container>
    </MotionBox>
  );
}
