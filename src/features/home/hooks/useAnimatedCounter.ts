import { useEffect } from "react";
import { animate, useMotionValue, useTransform } from "framer-motion";

export function useAnimatedCounter(target: number, duration: number) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) =>
    Math.round(latest).toLocaleString(),
  );

  useEffect(() => {
    const animation = animate(count, target, { duration, ease: "easeOut" });
    return animation.stop;
  }, [count, target, duration]);

  return rounded;
}
