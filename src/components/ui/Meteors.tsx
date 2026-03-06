"use client";

import { cn } from "@/utils/cn";
import { motion } from "framer-motion"; // fixed import
import { useEffect, useState } from "react";

export const Meteors = ({
  number = 20,
  className,
}: {
  number?: number;
  className?: string;
}) => {
  const [randomValues, setRandomValues] = useState<
    { delay: string; duration: string }[]
  >([]);

  useEffect(() => {
    const values = Array.from({ length: number }).map(() => ({
      delay: `${Math.random() * 5}s`,
      duration: `${Math.floor(Math.random() * (10 - 5) + 5)}s`,
    }));
    setRandomValues(values);
  }, [number]);

  if (randomValues.length === 0) return null; // wait for randoms to be generated

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {randomValues.map(({ delay, duration }, idx) => {
        const position = idx * (800 / number) - 400;

        return (
          <span
            key={"meteor" + idx}
            className={cn(
              "animate-meteor-effect absolute h-0.5 w-0.5 rotate-[45deg] rounded-[9999px] bg-[#ff5383] shadow-[0_0_0_1px_#ffffff10]",
              "before:absolute before:top-1/2 before:h-[1px] before:w-[50px] before:-translate-y-[50%] before:transform before:bg-gradient-to-r before:from-[#54439c] before:to-transparent before:content-['']",
              className
            )}
            style={{
              top: "-40px",
              left: `${position}px`,
              animationDelay: delay,
              animationDuration: duration,
            }}
          />
        );
      })}
    </motion.div>
  );
};
