import DiagonalMarquee from "@/components/ui/DiagonalMarquee";
import { zoomIn } from "@/components/ui/Variants";
import dynamic from "next/dynamic";

const AnimatedWrapper = dynamic(
  () => import("@/components/ui/AnimatedWrapper"),
  {
    ssr: true,
  }
);
const AnimatedButton = dynamic(() => import("@/components/ui/AnimatedButton"), {
  ssr: true,
});
const CollaborateForm = dynamic(() => import("@/components/CollaborateForm"), {
  ssr: true,
});
const FaqSection = dynamic(() => import("@/components/FaqSection"), {
  ssr: true,
});
const NewsLatter = dynamic(() => import("@/components/NewsLatter"), {
  ssr: true,
});
const OurBlog = dynamic(() => import("@/components/OurBlog"), {
  ssr: true,
});
const Testimonial = dynamic(() => import("@/components/Testimonial"), {
  ssr: true,
});
const JobCards = dynamic(() => import("@/components/JobCards"), {
  ssr: true,
});

function page() {
  return (
    <div className="rounded-b-2xl bg-white flex flex-col gap-6 sm:gap-10 lg:gap-16 py-10">
      <div className="flex flex-col gap-6 sm:gap-10 lg:gap-16 container mx-auto px-4">
        {/* We’re Hiring section */}
        <AnimatedWrapper variant={zoomIn(0.2)}>
          <div className="space-y-5 sm:space-y-10">
            <AnimatedButton name="We’re Hiring" />
            <h2 className="heading-dark">Be Part of our Mission</h2>
            <p className="text-500">
              Join a team driven by purpose, creativity, and innovation. At the
              heart of everything we do is a mission to make a real difference.
              Let your skills grow where your work truly matters.
            </p>
          </div>
        </AnimatedWrapper>
      </div>
      {/* Diagonal Marquee section */}
      <DiagonalMarquee />
      <div className="flex flex-col gap-6 sm:gap-10 lg:gap-16 container mx-auto px-4">
        <JobCards />
      </div>
      {/* our blog section */}
      <OurBlog />
      <div className="flex flex-col gap-6 sm:gap-10 lg:gap-16 container mx-auto px-4">
        {/* testimonial section */}
        <Testimonial />
        {/* newslatter section */}
        <NewsLatter
          title={"Ready to Explore Exponential Growth?"}
          description={
            "We’re excited to connect and explore how our Exponential Transformation approach can create new opportunities for your business. By leveraging cutting-edge strategies and technologies, we help unlock innovation and drive sustainable growth."
          }
          buttoname1={"Schedule a Quick Call Now"}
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
