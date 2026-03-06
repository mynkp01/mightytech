"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import dynamic from "next/dynamic";
import Button from "./ui/Button";
import { zoomIn } from "./ui/Variants";

interface BookingCardProps {
  title: string;
  description: string[];
  buttoname: string;
  animatoncontent?: string;
}

const AnimatedWrapper = dynamic(
  () => import("@/components/ui/AnimatedWrapper"),
  {
    ssr: true,
  }
);
const AnimatedButton = dynamic(() => import("@/components/ui/AnimatedButton"), {
  ssr: true,
});

function BookingCard({
  title,
  description,
  buttoname,
  animatoncontent,
}: BookingCardProps) {
  return (
    <AnimatedWrapper variant={zoomIn(0.2)}>
      <div className="relative overflow-hidden bg-black">
        <div className="container mx-auto px-4 py-6 sm:py-12 lg:py-16 space-y-6 md:space-y-10">
          {animatoncontent && (
            <AnimatedButton name={animatoncontent} color="bg-white" />
          )}
          <h2 className="heading-white">{title}</h2>
          <div className="space-y-4">
            {description.length &&
              description?.map((value, i) => (
                <p key={i} className="body-text-white-normal md:w-5/6">
                  {value}
                </p>
              ))}
          </div>
          <div className="md:flex grid gap-3">
            <Button name={buttoname} />
          </div>
        </div>
        <div className="absolute -bottom-[15%] -right-[40%] sm:-bottom-[60%] sm:-right-[50%] md:-top-0  md:-right-[45%] w-full">
          <DotLottieReact src="/animations/animation.lottie" loop autoplay />
        </div>
      </div>
    </AnimatedWrapper>
  );
}

export default BookingCard;
