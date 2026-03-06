"use client";
import { stagger, useAnimate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

function TextGenerateEffect({
  content,
  className,
  duration = 0.5,
}: {
  content: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [scope, animate] = useAnimate();

  useEffect(() => {
    if (!isInView) return;

    animate(
      "span",
      { opacity: 1, y: 0 },
      {
        duration,
        delay: stagger(0.02),
        ease: "easeOut",
      }
    );
  }, [isInView, animate, duration]);

  return (
    <div ref={ref}>
      <p ref={scope} className={className}>
        {content.split("").map((letter, i) => (
          <span
            key={i}
            style={{
              opacity: 0,
              transform: "translateY(10px)",
            }}
          >
            {letter}
          </span>
        ))}
      </p>
    </div>
  );
}

export default TextGenerateEffect;
