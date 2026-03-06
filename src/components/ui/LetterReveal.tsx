"use client";
import { useEffect, useRef, useState } from "react";

function LetterReveal({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top > windowHeight) return setScrollProgress(0);
      if (rect.bottom < 0) return setScrollProgress(1);

      const scrollRatio = 1 - rect.top / windowHeight;
      setScrollProgress(Math.min(Math.max(scrollRatio, 0), 1));
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const letters = text.split("");

  return (
    <h2
      ref={ref}
      className="content-text text-center py-5 flex flex-wrap justify-center"
    >
      {letters.map((letter, i) => {
        const delayPerLetter = i / letters.length;
        const isVisible = scrollProgress > delayPerLetter;

        return (
          <span
            key={i}
            style={{
              color: isVisible ? "#161616" : "#d1d5db",
              transition: "color 0.2s ease",
              display: "inline-block",
              marginRight: letter === " " ? "0.8rem" : "0em",
            }}
          >
            {letter}
          </span>
        );
      })}
    </h2>
  );
}

export default LetterReveal;
