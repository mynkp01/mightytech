"use client";

import { BlogData } from "@/data/CommanData";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import AnimatedWrapper from "./ui/AnimatedWrapper";
import Button from "./ui/Button";
import { fadeInUp } from "./ui/Variants";

const AnimatedButton = dynamic(() => import("@/components/ui/AnimatedButton"), {
  ssr: true,
});
const CustomImage = dynamic(() => import("@/components/ui/CustomImage"), {
  ssr: true,
});

function OurBlog() {
  return (
    <AnimatedWrapper variant={fadeInUp(0.3)}>
      <section className="relative overflow-clip bg-black">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-5 gap-8 py-16">
          {/* Left Sticky Column */}
          <div className="lg:col-span-2 lg:sticky top-20 self-start space-y-6 z-10 lg:h-[calc(100vh-6rem)]">
            <AnimatedButton name={"Our Blog"} color="bg-white" />
            <h2 className="heading-white">The Insightful Hub</h2>
            <p className="body-text-white-normal">
              Discover thought-provoking articles, expert insights, and the
              latest trends shaping the future.
            </p>
            <Button name="Explore Blogs" />
          </div>

          {/* Scrollable Right Column */}
          <div className="lg:col-span-3 space-y-8 overflow-visible">
            <div className="grid sm:grid-cols-2 gap-4">
              {BlogData.map((item, index) => (
                <Link
                  href={item?.link || "#"}
                  key={index}
                  className="group space-y-5 h-fit"
                >
                  <motion.div className="relative rounded-xl z-10">
                    <CustomImage
                      src={item?.image.src}
                      alt={item?.title || "Blog image"}
                      className="w-full h-full rounded-2xl"
                    />
                    <div className="absolute top-5 right-5">
                      <div className="bg-white rounded-full relative overflow-hidden w-6 xs:w-8 h-6 xs:h-8 shadow-[0_2px_5px_rgba(1,1,0,0.2)]">
                        <p className="size-4 xs:size-5 text-black arrow-out absolute left-1 xs:left-1.5 top-1 xs:top-1.5 inset-0 flex items-center justify-center">
                          {item.icon && <item.icon />}
                        </p>
                        <p className="size-4 xs:size-5 text-black arrow-in absolute left-1 xs:left-1.5 top-1 xs:top-1.5 inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100">
                          {item.icon && <item.icon />}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <p className="btn-text-white bg-white/20 px-4 py-1 rounded-full">
                        {item?.tag}
                      </p>
                      <p className="body-text-white-normal">{item?.date}</p>
                    </div>
                    <h4 className="sub-heading-white">{item?.title}</h4>
                    <p className="body-text-white-normal line-clamp-2">
                      {item?.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Background Animation */}
          <motion.div className="absolute -bottom-[45%] md:-bottom-[10%] lg:-bottom-[15%] xl:-bottom-[13%] -left-[45%] w-full h-full sm:h-fit pointer-events-none">
            <DotLottieReact src="/animations/animation.lottie" loop autoplay />
          </motion.div>
        </div>
      </section>
    </AnimatedWrapper>
  );
}

export default OurBlog;
