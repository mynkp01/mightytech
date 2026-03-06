import { Services } from "@/assets";
import { fadeInUp, zoomIn } from "@/components/ui/Variants";
import {
  GccModelData,
  HowItWorksData,
  MightyStackData,
  WeHandleData,
} from "@/data/CommanData";
import dynamic from "next/dynamic";

const AnimatedButton = dynamic(() => import("@/components/ui/AnimatedButton"), {
  ssr: true,
});
const CustomImage = dynamic(() => import("@/components/ui/CustomImage"), {
  ssr: true,
});
const AnimatedWrapper = dynamic(
  () => import("@/components/ui/AnimatedWrapper"),
  {
    ssr: true,
  }
);
const Button = dynamic(() => import("@/components/ui/Button"), {
  ssr: true,
});
const OurClient = dynamic(() => import("@/components/OurClient"), {
  ssr: true,
});
const NewsLatter = dynamic(() => import("@/components/NewsLatter"), {
  ssr: true,
});
const Testimonial = dynamic(() => import("@/components/Testimonial"), {
  ssr: true,
});
const CollaborateForm = dynamic(() => import("@/components/CollaborateForm"), {
  ssr: true,
});
const FaqSection = dynamic(() => import("@/components/FaqSection"), {
  ssr: true,
});
const OurGccModel = dynamic(() => import("@/components/OurGccModel"), {
  ssr: true,
});

function page() {
  return (
    <div className="rounded-b-2xl bg-white flex flex-col gap-6 sm:gap-10 lg:gap-16 py-10">
      <div className="flex flex-col gap-6 sm:gap-10 lg:gap-16 container mx-auto px-4">
        <AnimatedWrapper
          variant={zoomIn(0.2)}
          className="space-y-5 sm:space-y-10"
        >
          <AnimatedButton name="GCC Service" />
          <h2 className="heading-dark">
            Global Capability Centers by Mighty Tech
          </h2>
          <p className="text-500">
            Build your offshore team. Own the delivery. Grow without chaos.
          </p>
        </AnimatedWrapper>
        <div className="grid lg:flex gap-6">
          {/* Services section */}
          <AnimatedWrapper variant={zoomIn(0.2)} className="lg:w-[55%]">
            <CustomImage
              src={Services.src}
              alt={"Services"}
              className="w-full h-full object-cover rounded-xl"
            />
          </AnimatedWrapper>
          <AnimatedWrapper
            variant={zoomIn(0.2)}
            className="space-y-5 sm:space-y-10 lg:w-[45%]"
          >
            <p className="text-500">
              We help you set up and manage your own Global Capability Center
              (GCC) in India — tailored to your business stage and backed by a
              stack that actually works.
            </p>
            <Button name="Consult Our Experts" />
          </AnimatedWrapper>
        </div>
        {/* Our Client section */}
        <OurClient />
      </div>
      {/* What We Handle section */}
      <div className="bg-black py-14 relative overflow-hidden">
        <div className="container mx-auto space-y-5 sm:space-y-10 px-4">
          <AnimatedWrapper
            variant={fadeInUp(0.3)}
            className="space-y-5 sm:space-y-10"
          >
            <h2 className="heading-white">What We Handle</h2>
            <p className="body-text-white-normal">
              We set up the team. You stay in control of outcomes.
            </p>
          </AnimatedWrapper>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {WeHandleData.map((item, index) => (
              <AnimatedWrapper
                variant={fadeInUp(0.3)}
                key={index}
                className="bg-white/15 rounded-xl p-6 space-y-6"
              >
                <p className="bg-black w-fit p-2 rounded-lg">{<item.icon />}</p>
                <p className="body-text-white-normal">{item.description}</p>
              </AnimatedWrapper>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-6 sm:gap-10 lg:gap-16 container mx-auto px-4">
        {/* MightyGCC Stack section */}
        <AnimatedWrapper variant={zoomIn(0.2)}>
          <div className="space-y-5 sm:space-y-10">
            <AnimatedButton name="Stack" />
            <h2 className="heading-dark">The MightyGCC Stack</h2>
            <p className="text-500">
              Everything your offshore team needs — modular, lean, and reliable.
            </p>
          </div>
        </AnimatedWrapper>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MightyStackData.map((item, index) => (
            <AnimatedWrapper key={index} variant={zoomIn(0.2)}>
              <div className="bg-black/5 rounded-2xl p-6 h-full space-y-4">
                <div className="flex gap-4 items-center">
                  <span className="bg-primary-500 p-3 text-white rounded-lg">
                    {item.icon}
                  </span>
                  <p className="text-700">{item?.title}</p>
                </div>
                <div className="space-y-3">
                  <p className="text-500">{item?.description}</p>
                  <p className="text-500">{item?.description1}</p>
                </div>
              </div>
            </AnimatedWrapper>
          ))}
        </div>
      </div>
      {/* Choose Your GCC Model section */}
      <OurGccModel
        btnName={"Choose GCC"}
        title={"Choose Your GCC Model"}
        description={
          "Different models for different stages of growth. Pick one that fits now — and scale later."
        }
        data={GccModelData}
      />
      <div className="flex flex-col gap-6 sm:gap-10 lg:gap-16 container mx-auto px-4">
        {/* How It Works section */}
        <div className="space-y-6 sm:space-y-10 lg:space-y-14">
          <AnimatedWrapper
            variant={zoomIn(0.2)}
            className="space-y-5 sm:space-y-10"
          >
            <AnimatedButton name="How It Works" />
            <h2 className="heading-dark">Your GCC in 4 Simple Steps</h2>
          </AnimatedWrapper>
          {/* How It Works Data */}
          <div className="grid md:grid-cols-2 gap-6">
            {HowItWorksData.map((item, index) => (
              <AnimatedWrapper key={index} variant={zoomIn(0.2)}>
                <div className="bg-black/5 rounded-2xl p-6 flex gap-4 h-full">
                  <p className="sub-heading-dark border border-black max-h-12 min-w-12 rounded-full flex items-center justify-center">
                    {item?.number}
                  </p>
                  <div className="space-y-3">
                    <p className="text-700">{item?.title}</p>
                    <p className="text-500">{item?.description}</p>
                  </div>
                </div>
              </AnimatedWrapper>
            ))}
          </div>
          <Button name="Book Your Discovery Call" />
        </div>
        {/* newslatter section */}
        <NewsLatter
          title={"Operate from Ahmedabad. "}
          title1={"Build inside GIFT City."}
          description={
            "We're headquartered in Ahmedabad, with full support to build your GCC inside GIFT City, Gandhinagar — India’s International Financial Services Centre (IFSC)."
          }
          buttoname1={"Talk to Us About GIFT City Builds"}
          list={{
            header: `Why GIFT City matters: `,
            item: [
              "Strategic zone for BFSI, fintech, and cross-border businesses",
              "Supports GCC and GTC (Global Treasury Center) setups",
              "Tax-efficient, regulator-friendly, SEZ benefits",
              "Co-locate your tech + treasury teams under one roof",
            ],
            footer:
              "Thinking about setting up in GIFT City? We’ll help you design and execute the plan.",
          }}
        />
        {/* testimonial section */}
        <Testimonial />
        {/* newslatter section */}
        <NewsLatter
          title={"Let’s Build Your GCC"}
          description={
            "Set up your Global Capability Center with speed, scale, and strategic focus. From blueprint to execution — we’re yourtrusted partner in growth."
          }
          mail1={"hello@mightytech.xyz"}
          mail2={"www.mightytech.xyz/gcc"}
          buttoname1={"Schedule a Quick Call Now"}
          buttoname2={"Download GCC Overview"}
        />
        {/* Collaborate Form section */}
        <CollaborateForm />
        {/* faq section */}
        <FaqSection />
      </div>
    </div>
  );
}

export default page;
