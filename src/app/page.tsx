"use client";
import { OurModelData } from "@/data/CommanData";
import dynamic from "next/dynamic";

const HeroBanner = dynamic(() => import("@/components/HeroBanner"), {
  ssr: true,
});
const OurClient = dynamic(() => import("@/components/OurClient"), {
  ssr: true,
});
const VideoSection = dynamic(() => import("@/components/VideoSection"), {
  ssr: true,
});
const MakeMightyTech = dynamic(() => import("@/components/MakeMightyTech"), {
  ssr: true,
});
const WorkShop = dynamic(() => import("@/components/WorkShop"), {
  ssr: true,
});
const Portfolio = dynamic(() => import("@/components/Portfolio"), {
  ssr: true,
});
const OurProcess = dynamic(() => import("@/components/OurProcess"), {
  ssr: true,
});
const Services = dynamic(() => import("@/components/Services"), {
  ssr: true,
});
const TechStack = dynamic(() => import("@/components/TechStack"), {
  ssr: true,
});
const OurBlog = dynamic(() => import("@/components/OurBlog"), {
  ssr: true,
});
const Testimonial = dynamic(() => import("@/components/Testimonial"), {
  ssr: true,
});
const NewsLatter = dynamic(() => import("@/components/NewsLatter"), {
  ssr: true,
});
const FaqSection = dynamic(() => import("@/components/FaqSection"), {
  ssr: true,
});
const OurGccModel = dynamic(() => import("@/components/OurGccModel"), {
  ssr: true,
});

export default function Home() {
  return (
    <div className="flex flex-col gap-16 bg-white rounded-b-2xl pb-10">
      <HeroBanner />
      <div className="container mx-auto px-4 flex flex-col gap-16">
        <OurClient />
        <VideoSection />
      </div>
      <OurGccModel
        btnName={"Our GCC Model"}
        title={"One Platform. Five Ways to Build."}
        description={
          "Each model is tailored to a specific kind of client. Start where you are. Grow as you go."
        }
        data={OurModelData}
      />
      <MakeMightyTech />
      <div className="container mx-auto px-4 flex flex-col gap-16">
        <WorkShop />
      </div>
      <Services />
      <div className="container mx-auto px-4 flex flex-col gap-16">
        <OurProcess />
      </div>
      <Portfolio />
      <div className="container mx-auto px-4 flex flex-col gap-16">
        <TechStack />
      </div>
      <OurBlog />
      <div className="container mx-auto px-4 flex flex-col gap-16">
        <Testimonial />
        <NewsLatter
          title={"Ready to Transform Your Business?"}
          description={
            "We're more than just a vendor; we're your strategic partner in achieving unparalleled digital success. Let's start the conversation."
          }
          buttoname1={"Schedule a Quick Call Now"}
        />
        <FaqSection />
      </div>
    </div>
  );
}
