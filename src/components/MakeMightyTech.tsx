"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import AnimatedWrapper from "./ui/AnimatedWrapper";
import Button from "./ui/Button";
import { fadeInUp } from "./ui/Variants";

const AnimatedButton = dynamic(() => import("@/components/ui/AnimatedButton"), {
  ssr: true,
});

function MakeMightyTech() {
  const [activeIndex, setActiveIndex] = useState<number>(null);
  const [animationPhase, setAnimationPhase] = useState<number>(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ];

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const containerTop = containerRef.current.offsetTop;
      const scrollY = window.scrollY;

      if (containerTop > scrollY) return;

      const relativeY = scrollY - containerTop;
      const sectionHeight = window.innerHeight;
      const scrollProgress = relativeY / sectionHeight;
      const index = Math.floor(scrollProgress);
      const phaseProgress = scrollProgress % 1;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          setActiveIndex(Math.max(0, Math.min(index, sectionRefs.length - 1)));
          setAnimationPhase(phaseProgress < 0.5 ? 1 : 2);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const sectionClass = (index: number, bg: string): string => {
    const isActive = activeIndex === index;
    const isBeforeActive = activeIndex > index;
    const isAfterActive = activeIndex < index;

    let translateClass = "";
    let sizeClass = "h-[60%] overflow-hidden";

    if (isActive) {
      if (animationPhase === 1) {
        translateClass = "translate-y-0 opacity-100";
        sizeClass = "h-[70%] overflow-hidden rounded-2xl";
      } else {
        translateClass = "translate-y-0 opacity-100";
        sizeClass = "h-full !max-w-full";
      }
    } else if (isBeforeActive) {
      translateClass = "translate-y-0 opacity-100";
      sizeClass = "h-full !max-w-full";
    } else if (isAfterActive) {
      translateClass = "translate-y-[100%] opacity-0";
      sizeClass = "h-[70%] !max-w-full overflow-hidden";
    }

    return `absolute container mx-auto max-h-screen transition-all duration-700 ease-in-out
      ${bg}
      ${translateClass}
      ${sizeClass}
      px-4 p-6 xs:p-8 md:p-14
      ${isActive ? "z-30" : isBeforeActive ? "z-20" : "z-10"}`;
  };

  return (
    <>
      {/* Sticky Fullscreen Section Wrapper */}
      <div ref={containerRef} className="relative h-[400vh]">
        <AnimatedWrapper variant={fadeInUp(0.5)}>
          <div className="space-y-5 sm:space-y-10 container mx-auto px-4">
            <AnimatedButton name={"We are different from others"} />
            <h2 className="heading-dark">What Makes Mighty Tech Different?</h2>
            <p className="text-500">
              <span className="text-primary-500">Glad you asked!</span> Here’s
              what makes us your ideal tech partner
            </p>
          </div>
        </AnimatedWrapper>
        <div className="sticky top-0 h-screen flex flex-col items-center justify-center">
          {/* Section 1 */}
          <div
            ref={sectionRefs[0]}
            className={sectionClass(0, "bg-primary-500")}
          >
            <div className="container mx-auto space-y-20">
              <div className="space-y-5">
                <p className="sub-heading-dark bg-white text-black p-2 w-fit">
                  Exponential, Not Just Digital
                </p>
                <p className="sub-heading-white">
                  Digital transformation helps modernise, but Exponential
                  Transformation reimagines what's possible. It's not just about
                  adopting new tools; it's about unlocking entirely new business
                  models and revenue streams.
                </p>
                <p className="sub-heading-white">
                  We help you reinvent processes and strategically integrate
                  exponential technologies like AI, Generative AI, IoT, and
                  Digital Twin for radical growth.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    name="Rethink your Roadmap"
                    background="white"
                    text="#54439c"
                  />
                  <Button
                    name="Redesign for 10x impact"
                    background="white"
                    text="#54439c"
                  />
                </div>
              </div>
              <h2 className="text-5xl sm:text-6xl lg:text-8xl font-bold text-white/10">
                Exponential, Not Just Digital
              </h2>
            </div>
          </div>

          {/* Section 2 */}
          <div ref={sectionRefs[1]} className={sectionClass(1, "bg-white")}>
            <div className="container mx-auto space-y-20">
              <div className="space-y-5">
                <p className="sub-heading-white bg-black text-white p-2 w-fit">
                  We Get Products Built (and Launched!)
                </p>
                <p className="sub-heading-dark">
                  Web apps, mobile apps, software products, eCommerce platforms
                  - you name it, we build it. From an MVP to the full-scale
                  product, our Design Thinking ensures we build what your
                  customers actually love.
                </p>
                <p className="sub-heading-dark">
                  Our process is rooted in Design Thinking, ensuring we don’t
                  just build functional solutions - we craft experiences your
                  users genuinely enjoy.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    name="Explore Digital Design"
                    background="black"
                    text="white"
                  />
                  <Button
                    name="Suite Leadership , On-Demand"
                    background="black"
                    text="white"
                  />
                </div>
              </div>
              <h2 className="text-5xl sm:text-6xl lg:text-8xl font-bold text-black/10">
                We Get Products Built
              </h2>
            </div>
          </div>

          {/* Section 3 */}
          <div ref={sectionRefs[2]} className={sectionClass(2, "bg-black")}>
            <div className="container mx-auto space-y-20">
              <div className="space-y-5">
                <p className="sub-heading-dark bg-white text-black p-2 w-fit">
                  Need a Tech Leader? Borrow Ours
                </p>
                <p className="sub-heading-white">
                  Your Business Deserves Top-Tier Guidance
                </p>
                <p className="sub-heading-white">
                  Imagine having a seasoned tech, product, or digital leader by
                  your side, guiding your most critical decisions – but only
                  when you need them. That's what our fractional CTO, CDO, and
                  CPO services offer. We bring the strategic direction and
                  experience of an executive team without the burden of a
                  full-time hire, making it ideal for growing businesses and
                  startups.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    name="Rethink your Roadmap"
                    background="white"
                    text="black"
                  />
                  <Button
                    name="Redesign for 10x impact"
                    background="white"
                    text="black"
                  />
                </div>
              </div>
              <h2 className="text-5xl sm:text-6xl lg:text-8xl font-bold text-white/10">
                Need a Tech Leader?
              </h2>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MakeMightyTech;
