"use client";

import { cn } from "@/utils/cn";
import { motion } from "framer-motion";
import { useState } from "react";

type Tab = {
  tabname: string;
  value: string;
  content?: string | React.ReactNode;
};

export const Tabs = ({
  tabs,
  containerClassName,
  activeTabClassName,
  tabClassName,
  contentClassName,
}: {
  tabs: Tab[];
  containerClassName?: string;
  activeTabClassName?: string;
  tabClassName?: string;
  contentClassName?: string;
}) => {
  const [activeTab, setActiveTab] = useState<Tab>(tabs[0]);

  return (
    <>
      <div
        className={cn(
          "flex flex-row gap-4 items-center justify-start flex-wrap max-w-full w-full",
          containerClassName
        )}
      >
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "relative rounded-full text-sm px-4 py-1.5 text-nowrap transition-all",
              activeTab.value === tab.value
                ? "text-white"
                : "text-black bg-black/5",
              tabClassName
            )}
            style={{ transformStyle: "preserve-3d" }}
          >
            {activeTab.value === tab.value && (
              <motion.div
                layoutId="clickedbutton"
                transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
                className={cn(
                  "absolute inset-0 bg-black rounded-full z-[-1]",
                  activeTabClassName
                )}
              />
            )}
            <span className="relative z-10">{tab.tabname}</span>
          </button>
        ))}
      </div>

      <FadeInDiv active={activeTab} className={cn("mt-10", contentClassName)} />
    </>
  );
};

export const FadeInDiv = ({
  active,
  className,
}: {
  active: Tab;
  className?: string;
}) => {
  return (
    <motion.div
      key={active.value}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className={cn("w-full h-full", className)}
    >
      {active.content}
    </motion.div>
  );
};
