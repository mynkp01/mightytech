"use client";
import dynamic from "next/dynamic";
import AnimatedWrapper from "./ui/AnimatedWrapper";
import { fadeInUp } from "./ui/Variants";

const AnimatedButton = dynamic(() => import("@/components/ui/AnimatedButton"), {
  ssr: true,
});

function OurProcess() {
  return (
    <div>
      <AnimatedWrapper variant={fadeInUp(0.3)}>
        <div className="space-y-5 sm:space-y-10">
          <AnimatedButton name={"Our Process"} />
          <h2 className="heading-dark">
            Our Proven Digital Product Development Process
          </h2>
          <p className="text-500">
            Here’s exactly how we build awesome
            <span className="text-primary-500">
              {" "}
              digital products at Mighty Tech
            </span>{" "}
            (no jargon, just clarity):
          </p>
        </div>
      </AnimatedWrapper>
    </div>
  );
}

export default OurProcess;
