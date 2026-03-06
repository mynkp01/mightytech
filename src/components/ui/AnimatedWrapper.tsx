// components/AnimatedWrapper.tsx
"use client";

import { motion, useInView } from "framer-motion";
import { ReactNode, useRef } from "react";

type AnimationVariant = Record<string, any>;

type AnimatedWrapperProps = {
  children: ReactNode;
  variant: AnimationVariant;
  once?: boolean;
  className?: string;
};

export default function AnimatedWrapper({
  children,
  variant,
  once = true,
  className,
}: AnimatedWrapperProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once });

  return (
    <motion.div
      ref={ref}
      variants={variant}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}
