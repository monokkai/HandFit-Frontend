"use client";

import { motion } from "framer-motion";
import { Box } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/auth/context/AuthProvider";
import { useAnimatedCounter } from "../hooks/useAnimatedCounter";

const fadeIn = (delay: number = 0) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.4, ease: "easeOut" },
});

const HeroSection: React.FC = () => {
  const rounded = useAnimatedCounter(14000, 1.2);
  const router = useRouter();
  const { user, isLoading } = useAuth();

  const handleClick = () => {
    if (isLoading) return;
    router.push(user ? "/trainings" : "/auth");
  };

  const buttonText = isLoading
    ? "Loading..."
    : user
      ? "Go to Trainings! 💪"
      : "Try it free* 🚀";

  return (
    <Box
      as="section"
      minH="100vh"
      className="relative overflow-hidden py-20 sm:py-28 text-center items-center flex justify-center"
      bg="white"
    >
      <Box
        as="video"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="http://localhost:80/media/run.mp4" type="video/mp4" />
      </Box>

      <Box
        as="div"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
      >
        <Box as="div" className="w-[1000px] h-[1000px] rounded-full" />
      </Box>

      <Box
        as="div"
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <motion.h1 {...fadeIn(0)} className="text-4xl sm:text-6xl text-white">
          Stay fit, healthy <br className="sm:hidden" />
          <span className="text-[#AAFF03] dark:text-[#AAFF03] font-bold">
            with HandFit
          </span>
        </motion.h1>

        <motion.p
          {...fadeIn(0.08)}
          className="mt-6 text-lg sm:text-xl max-w-2xl mx-auto text-gray-200"
        >
          <strong>Personalized Workouts & Smart Progress Tracking</strong>: Get
          tailored fitness plans and detailed progress insights—automatically.
          Our AI analyzes your activity, tracks improvements, and delivers
          motivating feedback to help you stay on top of your goals.
        </motion.p>

        <motion.div {...fadeIn(0.16)} className="mt-10">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleClick}
            className="inline-flex rounded-[30px] items-center px-8 py-4 text-base font-medium text-black bg-[#AAFF03] hover:bg-[#8cdb00] transition-all group shadow-lg shadow-[#AAFF03]/20"
            aria-label="Start your fitness journey"
            disabled={isLoading}
          >
            {buttonText}
          </motion.button>
        </motion.div>

        <motion.div {...fadeIn(0.24)} className="mt-8 text-white">
          Join{" "}
          <motion.span className="font-bold text-[#AAFF03] dark:text-[#AAFF03]">
            {rounded}
          </motion.span>
          + fit people.
        </motion.div>
      </Box>
    </Box>
  );
};

export default HeroSection;
