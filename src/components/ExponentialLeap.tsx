"use client";
import {
  EtExponentialServiceImage1,
  EtExponentialServiceImage2,
} from "@/assets";
import { ExponentialLeapData } from "@/data/CommanData";
import dynamic from "next/dynamic";
import { fadeInUp } from "./ui/Variants";

const AnimatedButton = dynamic(() => import("@/components/ui/AnimatedButton"), {
  ssr: true,
});
const AnimatedWrapper = dynamic(
  () => import("@/components/ui/AnimatedWrapper"),
  {
    ssr: true,
  }
);
const CustomImage = dynamic(() => import("@/components/ui/CustomImage"), {
  ssr: true,
});

function ExponentialLeap() {
  return (
    <div className="bg-black py-14 relative overflow-hidden">
      <div className="container mx-auto space-y-5 sm:space-y-10 px-4">
        <AnimatedWrapper
          variant={fadeInUp(0.3)}
          className="space-y-5 sm:space-y-10"
        >
          <AnimatedButton name="Exponential Leap" color="bg-white" />
          <h2 className="heading-white">
            The Powerhouse Technologies Driving Your Exponential Leap
          </h2>
          <p className="body-text-white-normal">
            To achieve truly exponential results, we harness the power of
            next-generation technologies that are reshaping industries. Our
            expertise extends across:
          </p>
        </AnimatedWrapper>
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-10 items-center">
          <div className="space-y-6 xl:col-span-1">
            <AnimatedWrapper variant={fadeInUp(0.3)}>
              <CustomImage
                src={EtExponentialServiceImage1.src}
                alt={"Services"}
                className="w-full h-full object-cover rounded-3xl"
              />
            </AnimatedWrapper>
            <AnimatedWrapper variant={fadeInUp(0.3)}>
              <CustomImage
                src={EtExponentialServiceImage2.src}
                alt={"Services"}
                className="w-full h-full object-cover rounded-3xl"
              />
            </AnimatedWrapper>
          </div>
          <div className="xl:col-span-2">
            <AnimatedWrapper
              variant={fadeInUp(0.3)}
              className="relative border-l border-white/20 pl-8 space-y-6 xl:space-y-12"
            >
              {ExponentialLeapData.map((item, index) => (
                <div key={index} className="relative">
                  {/* Bullet */}
                  <div className="absolute -left-[40px] top-2 w-4 h-4 rounded-full border-2 border-white bg-black z-10" />

                  {/* Content */}
                  <div className=" space-y-3 xl:space-y-5">
                    <h4 className="sub-heading-white">{item.title}</h4>
                    <p className="body-text-white-normal">{item.desc}</p>
                  </div>
                </div>
              ))}
            </AnimatedWrapper>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExponentialLeap;
