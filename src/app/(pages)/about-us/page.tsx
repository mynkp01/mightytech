"use client";
import {
  About3,
  About4,
  ArrowIcon,
  EtExponentialServiceImage1,
} from "@/assets";
import { fadeInUp, zoomIn } from "@/components/ui/Variants";
import {
  OurCoreValueData,
  TeamData,
  WhatItsData,
  WhyClientsData,
} from "@/data/CommanData";
import { reey } from "@/utils/cn";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const NewsLatter = dynamic(() => import("@/components/NewsLatter"), {
  ssr: true,
});
const OurClient = dynamic(() => import("@/components/OurClient"), {
  ssr: true,
});
const Testimonial = dynamic(() => import("@/components/Testimonial"), {
  ssr: true,
});
const FaqSection = dynamic(() => import("@/components/FaqSection"), {
  ssr: true,
});
const AnimatedButton = dynamic(() => import("@/components/ui/AnimatedButton"), {
  ssr: true,
});
const CustomImage = dynamic(() => import("@/components/ui/CustomImage"), {
  ssr: true,
});
const Button = dynamic(() => import("@/components/ui/Button"), {
  ssr: true,
});
const AnimatedWrapper = dynamic(
  () => import("@/components/ui/AnimatedWrapper"),
  {
    ssr: true,
  }
);

function page() {
  return (
    <div className="rounded-b-2xl bg-white">
      <div className="flex flex-col gap-6 sm:gap-10 lg:gap-16 py-10 container mx-auto px-4">
        {/* About Us section */}
        <AnimatedWrapper
          variant={zoomIn(0.2)}
          className="space-y-5 sm:space-y-10 lg:flex"
        >
          <div className="space-y-5 sm:space-y-10 lg:w-[45%]">
            <AnimatedButton name="About Us" />
            <div>
              <h2 className="heading-dark">Hey there,</h2>
              <h2 className="heading-dark">We’re Mighty Tech</h2>
            </div>
          </div>
          <div className="space-y-3  lg:w-[55%]">
            <p className="text-black-400">
              We build bold products, lead digital revolutions, and help
              businesses grow exponentially.
            </p>
            <p className="text-500">We’re not your typical tech company.</p>
            <p className="text-500">
              We’re a crew of{" "}
              <span className="text-black-400">
                {" "}
                design thinkers, product nerds, tech futurists, and business
                strategists{" "}
              </span>
              who believe the right mix of empathy, code, and creativity can
              change everything.{" "}
              <span className="text-black-400">
                {" "}
                At Mighty Tech, we don’t just build stuff—we build what matters.
              </span>
            </p>
          </div>
        </AnimatedWrapper>
        {/* Our client section */}
        <OurClient />
        {/* Who We Are section */}
        <div className="space-y-5 sm:space-y-12">
          <AnimatedWrapper variant={fadeInUp(0.3)}>
            <div className="grid md:grid-cols-2 gap-4">
              <CustomImage
                src={About3.src}
                alt={"about"}
                className="w-full h-full object-cover rounded-xl"
              />
              <div className=" space-y-6 md:space-y-10 lg:space-y-14">
                <div className="space-y-3">
                  <h2 className="heading-dark-500">
                    Our 
                    <span className="relative inline-block">
                      <motion.span className="absolute inset-0 curved-edge" />
                      <span className="relative z-10 text-white font-semibold">
                        Vision{" "}
                      </span>
                    </span>{" "}
                  </h2>
                  <p className="text-500">
                    To enable global organizations to become more agile,
                    efficient, and future ready.
                  </p>
                </div>
                <div className="space-y-3">
                  <h2 className="heading-dark-500">
                    Our{" "}
                    <span className="relative inline-block">
                      <motion.span className="absolute inset-0 curved-edge" />
                      <span className="relative z-10 text-white font-semibold">
                        Mission
                      </span>
                    </span>{" "}
                  </h2>
                  <p className="text-500">
                    To help ambitious companies turn vision into velocity—by
                    blending Exponential Technologies with human-first design,
                    lean strategy, and hands-on execution.
                  </p>
                  <p className="text-500">
                    Whether you’re launching a product, scaling a platform, or
                    digitally transforming your entire business—we’re your team.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedWrapper>
        </div>
        {/* What We Do section */}
        <div className="space-y-5 sm:space-y-12">
          <AnimatedWrapper
            variant={fadeInUp(0.3)}
            className="space-y-5 sm:space-y-10"
          >
            <h2 className="heading-dark">What We Do (In One Breath)</h2>
            <p className="text-500">
              We build world-class web apps, mobile apps, eCommerce platforms,
              and large-scale software across industries.
            </p>
          </AnimatedWrapper>
          <AnimatedWrapper variant={zoomIn(0.2)}>
            <CustomImage
              src={About4.src}
              alt={"about"}
              className="w-full h-full object-cover"
            />
          </AnimatedWrapper>
          <AnimatedWrapper variant={fadeInUp(0.3)} className="space-y-3">
            <p className="text-black-400">
              We lead Exponential Transformation journeys using AI, IoT, Digital
              Twins, Blockchain, and Robotics.
            </p>
            <p className="text-black-400">
              We offer fractional CTO & CPO leadership for startups and scaleups
              who want to grow smart and move fast. And we do it all through our
              powerful, battle-tested Design Thinking framework.
            </p>
            <p className="text-black-400">
              We help great teams build the right thing, the right way.
            </p>
          </AnimatedWrapper>
        </div>
        {/* What Makes Us section */}
        <div className="space-y-5 sm:space-y-14">
          <AnimatedWrapper variant={fadeInUp(0.3)}>
            <div className="space-y-5 sm:space-y-10">
              <h2 className="heading-dark">What Makes Us... Mighty</h2>
              <p className="text-500">
                At Mighty Tech we use complex and advanced technologies for{" "}
                <span className="text-primary-500">
                  {" "}
                  delivering simplest and life-changing digital solutions.
                </span>{" "}
                We are loved globally for the following reasons.
              </p>
            </div>
          </AnimatedWrapper>
          <AnimatedWrapper variant={zoomIn(0.2)}>
            <div className="grid sm:grid-cols-2 gap-4">
              {OurCoreValueData.map((item, index) => (
                <div
                  key={index}
                  className="space-y-3 p-5 bg-black/5 rounded-2xl"
                >
                  <div className="heading-white font-outline text-right">
                    {item?.number}
                  </div>
                  <p className="text-black-400">{item?.title}</p>
                  <p className="text-500">{item?.description}</p>
                </div>
              ))}
            </div>
          </AnimatedWrapper>
        </div>
      </div>
      {/* Why Clients Love Working With Us section */}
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
          <div className="grid lg:flex gap-10">
            <AnimatedWrapper variant={fadeInUp(0.3)} className="lg:w-[40%]">
              <CustomImage
                src={EtExponentialServiceImage1.src}
                alt={"Services"}
                className="w-full h-full object-cover rounded-3xl"
              />
            </AnimatedWrapper>
            <div className="lg:w-[60%]">
              <AnimatedWrapper
                variant={fadeInUp(0.3)}
                className="relative border-l border-white/20 pl-8 space-y-6 xl:space-y-12"
              >
                {WhyClientsData.map((item, index) => (
                  <div key={index} className="relative">
                    {/* Bullet */}
                    <div className="absolute -left-[40px] top-2 w-4 h-4 rounded-full border-2 border-white bg-black z-10" />

                    {/* Content */}
                    <div className=" space-y-3 xl:space-y-5">
                      <h4 className="sub-heading-white">{item.title}</h4>
                    </div>
                  </div>
                ))}
              </AnimatedWrapper>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-6 sm:gap-10 lg:gap-16 py-10 container mx-auto px-4">
        {/* our team section */}
        <div className="space-y-5 sm:space-y-10">
          <AnimatedWrapper
            variant={fadeInUp(0.3)}
            className="space-y-5 sm:space-y-10"
          >
            <h2 className="heading-dark">Meet the Mighty Team</h2>
            <div className="space-y-3">
              <p className="text-500">
                Small enough to care. Sharp enough to solve. Bold enough to
                build the future.
              </p>
              <p className="text-500">
                We’re a team of designers, developers, strategists, engineers,
                and thinkers who thrive at the intersection of creativity and
                technology.
              </p>
              <p className="text-500">What binds us together?</p>
              <p className="text-500">
                We’re obsessed with solving real problems, designing better
                experiences, and helping our clients grow—with tech that doesn’t
                just work, but wows.
              </p>
            </div>
          </AnimatedWrapper>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {TeamData.map((item, index) => (
              <AnimatedWrapper key={index} variant={zoomIn(0.2)}>
                <div className="space-y-6">
                  <div>
                    <CustomImage
                      src={item?.image.src}
                      alt={"item.alt"}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className={`content-text text-center ${reey.className}`}>
                    {item?.name}
                  </p>
                  <p className="text-500 text-center">{item?.designation}</p>
                </div>
              </AnimatedWrapper>
            ))}
          </div>
        </div>
        {/* What It’s Like to Work section */}
        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatedWrapper
            variant={fadeInUp(0.2)}
            className="space-y-5 sm:space-y-10"
          >
            <h2 className="heading-dark">What It’s Like to Work With Us</h2>
            <p className="text-500">
              oin a team where your ideas matter and growth is constant. We
              believe great work happens when talented people collaborate
              freely.
            </p>
          </AnimatedWrapper>
          <div className="grid sm:grid-cols-2 gap-6 items-center">
            {/* Left Column: 3 items */}
            <div className="space-y-6">
              {WhatItsData.slice(0, 3).map((item, index) => (
                <AnimatedWrapper
                  variant={fadeInUp(0.2)}
                  key={index}
                  className="space-y-4"
                >
                  <div className="bg-black/5 p-6 rounded-xl space-y-4">
                    <ArrowIcon className="rotate-45" />
                    <p className="text-black-400">{item?.title}</p>
                    <p className="text-500">{item?.description}</p>
                  </div>
                </AnimatedWrapper>
              ))}
            </div>
            {/* Right Column: 2 items */}

            <div className="space-y-6">
              {WhatItsData.slice(3).map((item, index) => (
                <AnimatedWrapper
                  variant={fadeInUp(0.2)}
                  key={index}
                  className="space-y-4"
                >
                  <div className="bg-black/5 p-6 rounded-xl space-y-4">
                    <ArrowIcon className="rotate-45" />
                    <p className="text-black-400">{item?.title}</p>
                    <p className="text-500">{item?.description}</p>
                  </div>
                </AnimatedWrapper>
              ))}
            </div>
          </div>
        </div>
        {/* Based in Ideas section */}
        <AnimatedWrapper
          variant={fadeInUp(0.3)}
          className="space-y-5 sm:space-y-10"
        >
          <h2 className="heading-dark">Based in Ideas. Built for Impact.</h2>
          <div className="space-y-3">
            <p className="text-500">
              We work with clients around the world—from founders in San
              Francisco to manufacturers in Mumbai.
            </p>
            <p className="text-500">
              Whether you’re looking for a tech partner, a product co-pilot, or
              someone to just help you make sense of the madness—we’d love to
              chat.
            </p>
            <p className="text-500">Ready to build the future? So are we.</p>
          </div>
          <Button name="Book a Discovery Call" />
          <p className="text-500">
            Let me know if you want this styled into a wireframe, shortened for
            a one-pager, or customized for specific founder/stakeholder
            audiences!
          </p>
        </AnimatedWrapper>
        {/* Testimonial section */}
        <Testimonial />
        {/* NewsLatter section */}
        <NewsLatter
          title={"Real Talk? We’re Just Getting Started."}
          description={
            "Mighty Tech was born from a belief that technology + design + curiosity can change the way businesses grow. We’ve helped clients scale faster, launch smarter, and transform in ways they didn’t think possible."
          }
          list={{
            header: `And we’re just getting warmed up.`,
          }}
          buttoname1={"Let’s Build Something Bold Together"}
        />
        {/* faq section */}
        <FaqSection />
      </div>
    </div>
  );
}

export default page;
