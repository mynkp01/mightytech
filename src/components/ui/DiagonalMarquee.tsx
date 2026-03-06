"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const DiagonalMarquee = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [marqueeWidth, setMarqueeWidth] = useState(0);

  const text = "We're Hiring • Join Our Team • ";

  useEffect(() => {
    if (marqueeRef.current) {
      setMarqueeWidth(marqueeRef.current.scrollWidth);
    }
  }, [marqueeWidth]);

  return (
    <div className="relative w-full h-[150px] overflow-hidden z-50 bg-transparent">
      {/* Top ribbon */}
      <div className="absolute w-full transform bg-black top-1/3 -rotate-[7deg] md:-rotate-[5deg] xl:-rotate-[2.5deg]">
        <motion.div
          className="flex whitespace-nowrap text-white py-2"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
            duration: 25,
          }}
          ref={marqueeRef}
        >
          <span className="px-4">{text.repeat(20)}</span>
          <span className="px-4">{text.repeat(20)}</span>
        </motion.div>
      </div>

      {/* Bottom ribbon */}
      <div className="absolute w-full transform bg-black top-1/3 rotate-[7deg] md:rotate-[5deg]  xl:rotate-[2.5deg]">
        <motion.div
          className="flex whitespace-nowrap text-white py-2"
          animate={{ x: ["-50%", "0%"] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
            duration: 25,
          }}
        >
          <span className="px-4">{text.repeat(20)}</span>
          <span className="px-4">{text.repeat(20)}</span>
        </motion.div>
      </div>
    </div>
  );
};

export default DiagonalMarquee;
