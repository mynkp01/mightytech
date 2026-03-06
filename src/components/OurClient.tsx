"use client";

import {
  Asaar,
  CoolReach,
  DermaWellness,
  EeventBazaar,
  Novo,
  Raas,
  Ratnaafin,
} from "@/assets";
import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import AnimatedWrapper from "./ui/AnimatedWrapper";
import { fadeInUp } from "./ui/Variants";

const CustomImage = dynamic(() => import("@/components/ui/CustomImage"), {
  ssr: true,
});

const OurClient = () => {
  const [showSet, setShowSet] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowSet((prev) => !prev);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const gridContainerVariants: any = {
    initial: { opacity: 0, scale: 1 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const textVariants: any = {
    initial: { opacity: 0, scale: 0.9 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      scale: 0,
      transition: {
        duration: 0.5,
        ease: "easeIn",
      },
    },
  };

  const LogosSet1 = [
    { image: Asaar, alt: "Asaar" },
    { image: Raas, alt: "Raas" },
    { image: CoolReach, alt: "CoolReach" },
    { image: DermaWellness, alt: "DermaWellness" },
    { image: EeventBazaar, alt: "EeventBazaar" },
    { image: Novo, alt: "Novo" },
    { image: Ratnaafin, alt: "Ratnaafin" },
  ];

  const LogosSet2 = [
    { image: CoolReach, alt: "CoolReach" },
    { image: Novo, alt: "Novo" },
    { image: Ratnaafin, alt: "Ratnaafin" },
    { image: Raas, alt: "Raas" },
    { image: DermaWellness, alt: "DermaWellness" },
    { image: EeventBazaar, alt: "EeventBazaar" },
    { image: Asaar, alt: "Asaar" },
  ];

  const currentLogos = showSet ? LogosSet1 : LogosSet2;

  return (
    <AnimatedWrapper variant={fadeInUp(0.3)}>
      <div className="flex flex-col items-center justify-center text-black fade-up">
        {/* Heading */}
        <div className="flex items-center justify-center gap-4 py-8 w-full">
          <div className="flex-grow border border-gray-300 sm:block hidden" />
          <p className="text-sm md:text-base text-gray-600 font-medium">
            Trusted By 1600+ Happy Clients, including Fortune 500 Companies
          </p>
          <div className="flex-grow border border-gray-300 sm:block hidden" />
        </div>

        {/* Animated logo grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={showSet ? "logos-set-1" : "logos-set-2"}
            variants={gridContainerVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 py-8 w-full"
          >
            {currentLogos.map((logo) => (
              <motion.div
                key={logo.alt}
                variants={textVariants}
                className="flex items-center justify-center"
              >
                <CustomImage
                  src={logo.image.src}
                  alt={logo.alt}
                  width={150}
                  height={50}
                  className="object-contain max-h-12 grayscale hover:grayscale-0 transition duration-300"
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </AnimatedWrapper>
  );
};

export default OurClient;
