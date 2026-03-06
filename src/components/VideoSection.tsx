"use client";

import AnimatedWrapper from "./ui/AnimatedWrapper";
import LetterReveal from "./ui/LetterReveal";
import { fadeInUp } from "./ui/Variants";

function VideoSection() {
  return (
    <div className="space-y-10 md:space-y-16">
      <AnimatedWrapper variant={fadeInUp(0.3)}>
        <div className="grid md:grid-cols-2 gap-4">
          <h3 className="sub-heading-dark">
            In a world constantly evolving, are you simply adapting, or are you
            defining the future?
          </h3>
          <p className="text-500">
            At Mighty Tech, we don't just build technology; we build pathways to
            unparalleled growth. Based in India, we're your dedicated partner,
            helping innovative companies across the US, Australia, and India to
            conceptualize, create, and scale solutions that truly matter.
            Whether it's a groundbreaking product, a revolutionary
            transformation, or a world-class global team, we're here to make it
            Mighty.
          </p>
        </div>
      </AnimatedWrapper>
      <AnimatedWrapper variant={fadeInUp(0.3)}>
        <video className="h-full w-full rounded-lg" autoPlay muted loop>
          <source src="/video.mp4" type="video/mp4" />
        </video>
      </AnimatedWrapper>
      <div>
        <LetterReveal text="At Mighty Tech, we craft innovative, user-centric digital solutions for a transformative future. digital solutions for a transformative future." />
      </div>
    </div>
  );
}

export default VideoSection;
