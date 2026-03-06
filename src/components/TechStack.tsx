"use client";

import {
  Angular,
  Aws,
  Ci,
  Cloud,
  Docker,
  DotBackground,
  FireBase,
  Flutter,
  Java,
  Kubernetes,
  Laravel,
  MightyTechIcon,
  Mongo,
  MySql,
  NextJsIcon,
  NodeJs,
  Php,
  PostGresql,
  Python,
  ReactJsIcon,
  Redis,
  Vue,
} from "@/assets";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import AnimatedWrapper from "./ui/AnimatedWrapper";
import { fadeInUp } from "./ui/Variants";

const AnimatedButton = dynamic(() => import("@/components/ui/AnimatedButton"), {
  ssr: true,
});

const techStackLogos = [
  { icon: Aws, style: "top-[0%] left-[0%]" },
  { icon: Laravel, style: "top-[30%] left-[2%]" },
  { icon: Php, style: "bottom-[30%] left-[5%]" },
  { icon: Flutter, style: "bottom-[0%] left-[0%]" },
  { icon: Cloud, style: "top-[2%] left-[20%]" },
  { icon: MySql, style: "top-[35%] left-[23%]" },
  { icon: Java, style: "bottom-[25%] left-[26%]" },
  { icon: NodeJs, style: "bottom-[3%] left-[18%]" },
  { icon: Docker, style: "top-[12%] left-[35%]" },
  { icon: Angular, style: "bottom-[0%] left-[37%]" },
  { icon: Kubernetes, style: "top-[0%] right-[40%]" },
  { icon: Vue, style: "bottom-[4%] right-[40%]" },
  { icon: Ci, style: "top-[2%] right-[20%]" },
  { icon: Redis, style: "top-[30%] right-[27%]" },
  { icon: PostGresql, style: "top-[60%] right-[25%]" },
  { icon: NextJsIcon, style: "bottom-[0%] right-[20%]" },
  { icon: FireBase, style: "top-[0%] right-[0%]" },
  { icon: Mongo, style: "top-[33%] right-[3%]" },
  { icon: Python, style: "bottom-[25%] right-[5%]" },
  { icon: ReactJsIcon, style: "bottom-[2%] right-[0%]" },
];

const TechStack = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [lines, setLines] = useState<
    { x1: number; y1: number; x2: number; y2: number }[]
  >([]);

  useEffect(() => {
    if (!containerRef.current || !centerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const centerRect = centerRef.current.getBoundingClientRect();

    const centerX = centerRect.left + centerRect.width / 2 - containerRect.left;
    const centerY = centerRect.top + centerRect.height / 2 - containerRect.top;

    const newLines = iconRefs.current.map((ref) => {
      if (!ref) return { x1: 0, y1: 0, x2: 0, y2: 0 };
      const iconRect = ref.getBoundingClientRect();
      const iconX = iconRect.left + iconRect.width / 2 - containerRect.left;
      const iconY = iconRect.top + iconRect.height / 2 - containerRect.top;

      return {
        x1: centerX,
        y1: centerY,
        x2: iconX,
        y2: iconY,
      };
    });

    setLines(newLines);
  }, []);

  return (
    <AnimatedWrapper variant={fadeInUp(0.3)}>
      <div className="space-y-14">
        <div className="space-y-5 sm:space-y-10">
          <AnimatedButton name="Tech Stack" />
          <h2 className="heading-dark">
            Our Modern Tech Stack for Digital Products
          </h2>
          <p className="text-500">
            We use{" "}
            <span className="text-primary-500">
              scalable, reliable, future-ready
            </span>{" "}
            technologies for your product:
          </p>
        </div>
        <div
          style={{
            backgroundImage: `url(${DotBackground.src})`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            width: "100%",
            height: "100%",
          }}
          className="relative w-full h-full bg-white overflow-hidden py-4 px-4"
        >
          <div ref={containerRef} className="relative w-full h-[670px]">
            {/* Animated SVG Lines */}
            <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
              {lines.map((line, i) => {
                const cx =
                  (line.x1 + line.x2) / 2 + (Math.random() - 0.5) * 100;
                const cy =
                  i % 2 === 0
                    ? (line.y1 + line.y2) / 2 - 120
                    : (line.y1 + line.y2) / 2 + 120;
                const d = `M ${line.x1},${line.y1} Q ${cx},${cy} ${line.x2},${line.y2}`;
                const pathId = `tech-line-${i}`;

                return (
                  <g key={i}>
                    {/* Main dashed line path */}
                    <motion.path
                      id={pathId}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: 0.8,
                        delay: i * 0.02,
                        ease: "easeInOut",
                      }}
                      d={d}
                      stroke="#161616"
                      strokeWidth="0.5"
                      fill="none"
                      strokeDasharray="1 1"
                    />

                    {/* Moving dot */}
                    <motion.circle
                      r={3}
                      fill="#54439c"
                      initial={{ pathLength: 0, pathOffset: 1 }}
                      animate={{ pathOffset: 0 }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.1,
                      }}
                    >
                      <animateMotion
                        repeatCount="indefinite"
                        dur="3s"
                        keyPoints="0;1"
                        keyTimes="0;1"
                      >
                        <mpath xlinkHref={`#${pathId}`} />
                      </animateMotion>
                    </motion.circle>
                  </g>
                );
              })}
            </svg>

            {/* Center Icon */}
            <motion.div
              ref={centerRef}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute inset-0 h-fit w-32 p-4 top-[40%] left-[48%] -translate-y-1/2 bg-white rounded-xl shadow-[0_2px_5px_rgba(1,1,1,0.1)] border border-black/20 flex items-center justify-center z-10"
            >
              <MightyTechIcon />
            </motion.div>

            {/* Outer Icons with Motion */}
            {techStackLogos.map((logo, index) => (
              // ...existing code...
              <motion.div
                key={index}
                ref={(el) => {
                  iconRefs.current[index] = el;
                }}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.03, duration: 0.5 }}
                className={`absolute w-20 h-20 bg-white rounded-xl shadow-[0_2px_5px_rgba(1,1,1,0.1)] border border-black/20 flex items-center justify-center ${logo.style}`}
              >
                <logo.icon />
              </motion.div>
              // ...existing code...
            ))}
          </div>
        </div>
      </div>
    </AnimatedWrapper>
  );
};

export default TechStack;
