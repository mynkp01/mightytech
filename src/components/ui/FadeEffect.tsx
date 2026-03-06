// components/FadeEffect.tsx
"use client";

import { motion, useInView } from "framer-motion";
import { ReactNode, useRef } from "react";

type FadeEffectProps = {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  once?: boolean;
};

export default function FadeEffect({
  children,
  delay = 0.2,
  duration = 0.6,
  y = 20,
  once = true,
}: FadeEffectProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
