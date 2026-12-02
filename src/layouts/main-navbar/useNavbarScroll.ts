import { useEffect, useState } from "react";
import { useSpring } from "framer-motion";

export function useNavbarScroll() {
  const [isScrolled, setIsScrolled] = useState(false);
  const navbarWidth = useSpring(700, { stiffness: 300, damping: 35 });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true);
        navbarWidth.set(900);
      } else {
        setIsScrolled(false);
        navbarWidth.set(700);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [navbarWidth]);

  return { isScrolled, navbarWidth };
}
