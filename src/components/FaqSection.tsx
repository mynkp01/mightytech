"use client";

import { ChevronDown, ChevronUp } from "@/assets";
import { FaqData } from "@/data/CommanData";
import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useState } from "react";
import AnimatedWrapper from "./ui/AnimatedWrapper";
import { zoomIn } from "./ui/Variants";

const TextGenerateEffect = dynamic(
  () => import("@/components/ui/TextGenerateEffect"),
  {
    ssr: true,
  }
);
const AnimatedButton = dynamic(() => import("@/components/ui/AnimatedButton"), {
  ssr: true,
});

function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-5 sm:space-y-10">
      <AnimatedButton name="Yours Could Be Next!" />
      <div className="space-y-10 sm:space-y-14">
        <AnimatedWrapper variant={zoomIn(0.2)}>
          <div className="md:flex grid gap-4 justify-between items-end">
            <h2 className="heading-dark xl:w-1/2">
              Frequently asked Questions
            </h2>
            <p className="text-500 grid gap-1">
              <span className="text-primary-500">Got questions?</span> Here are
              answers to the ones we get asked most often.
            </p>
          </div>
        </AnimatedWrapper>
        <AnimatedWrapper variant={zoomIn(0.2)}>
          <div>
            {FaqData.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div
                  key={index}
                  initial={false}
                  transition={{ duration: 0.5 }}
                  className="shadow-input my-4 w-full bg-black/10 cursor-pointer rounded-lg p-4 xs:p-6"
                  onClick={() => toggleOpen(index)}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-medium text-black-400">
                      {item.question}
                    </h3>

                    <div className="relative h-6 w-6 flex-shrink-0">
                      <motion.div
                        className="absolute inset-0"
                        animate={{
                          rotate: isOpen ? 90 : 0,
                          scale: isOpen ? 0 : 1,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronUp className="h-5 w-5 text-black" />
                      </motion.div>
                      <motion.div
                        className="absolute inset-0"
                        animate={{
                          rotate: isOpen ? 0 : 90,
                          scale: isOpen ? 1 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className="h-5 w-5 text-black" />
                      </motion.div>
                    </div>
                  </div>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{
                          height: 0,
                          opacity: 0,
                        }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <TextGenerateEffect
                          content={item.answer}
                          className="text-400 pt-3"
                          duration={0.5}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </AnimatedWrapper>
      </div>
    </div>
  );
}

export default FaqSection;
