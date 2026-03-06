"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const AnimatedButton = ({ name, color = "bg-black/10" }) => {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    let timeoutId;

    const animateSequence = () => {
      setShowText(true);

      timeoutId = setTimeout(() => {
        setShowText(false);

        timeoutId = setTimeout(() => {
          animateSequence();
        }, 500);
      }, 2000);
    };

    timeoutId = setTimeout(() => {
      animateSequence();
    }, 500);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  const textVariants: any = {
    initial: { opacity: 0, scale: 0.9 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0.3,
        duration: 0.5,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      scale: 0,
      transition: {
        duration: 0.3,
        ease: "easeIn",
      },
    },
  };

  return (
    <div className="relative w-fit sm:h-11 h-16 flex items-center justify-center overflow-hidden z-10">
      <AnimatePresence mode="wait">
        {showText && (
          <motion.div
            key="animated-text"
            className={`${color} text-black px-6 py-2 text-sm xs:text-base rounded-full tracking-wide shadow-[0_2px_5px_rgba(1,1,1,0.1)]`}
            variants={textVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {name}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AnimatedButton;
