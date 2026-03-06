import { ArrowIcon, Industries, PlusIcon } from "@/assets";
import OurBlog from "@/components/OurBlog";
import { fadeInUp, zoomIn } from "@/components/ui/Variants";
import { DevelopmentData, DevelopmentServicesData } from "@/data/CommanData";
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
const NewsLatter = dynamic(() => import("@/components/NewsLatter"), {
  ssr: true,
});
const FaqSection = dynamic(() => import("@/components/FaqSection"), {
  ssr: true,
});
const Testimonial = dynamic(() => import("@/components/Testimonial"), {
  ssr: true,
});
const TechStack = dynamic(() => import("@/components/TechStack"), {
  ssr: true,
});
const Button = dynamic(() => import("@/components/ui/Button"), {
  ssr: true,
});

function page() {
  return (
    <div className="rounded-b-2xl bg-white flex flex-col gap-6 sm:gap-10 lg:gap-16 py-10">
      <div className="flex flex-col gap-6 sm:gap-10 lg:gap-16 container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-6 items-center">
          {/* Industry section */}
          <AnimatedWrapper variant={zoomIn(0.2)}>
            <div className="space-y-5 sm:space-y-10">
              <AnimatedButton name="Industry" />
              <h2 className="heading-dark">Pharmaceuticals & Healthcare</h2>
              <p className="text-500">
                Welcome to the new era of efficiency & innovation in the
                healthcare industry. We build software solutions for you to
                eliminate data silos, outdated tech, and get real-time insights
                to deliver exceptional care for your patients.
              </p>
              <Button name="Consult Our Experts" />
            </div>
          </AnimatedWrapper>
          <AnimatedWrapper variant={zoomIn(0.2)}>
            <div>
              <CustomImage
                src={Industries.src}
                alt={"Industries"}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          </AnimatedWrapper>
        </div>
        {/* Development Services section */}
        <AnimatedWrapper variant={fadeInUp(0.3)}>
          <div className="space-y-5 sm:space-y-10">
            <h2 className="heading-dark">
              Our Full-Stack Healthcare Software Development Services
            </h2>
            <p className="text-500">
              As a premier healthcare software development firm, Our expertise
              encompasses a comprehensive range of healthcare software
              development services, including:
            </p>
          </div>
        </AnimatedWrapper>
        {/* Development Services Data */}
        <div className="grid lg:grid-cols-2 gap-6">
          {DevelopmentServicesData.map((item, index) => (
            <AnimatedWrapper key={index} variant={zoomIn(0.2)}>
              <div className="grid xs:grid-cols-3 gap-3 md:gap-6 bg-black/5 rounded-2xl p-6 items-center">
                <div>
                  <CustomImage
                    src={item?.image.src}
                    alt={item?.alt}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <div className="xs:col-span-2 space-y-2">
                  <h3 className="sub-heading-dark">{item?.title}</h3>
                  <p className="text-500">{item?.description}</p>
                </div>
              </div>
            </AnimatedWrapper>
          ))}
        </div>
        {/* newslatter section */}
        <NewsLatter
          title={"Got An App Concept You're Itching To Bring To Life?"}
          description={
            "From initial consultation to launching on the app store, we’re here to be your dedicated partners every step of the way."
          }
          buttoname1={"Schedule a Quick Call Now"}
        />
        <AnimatedWrapper variant={fadeInUp(0.3)}>
          <div className="space-y-5 sm:space-y-10">
            <h2 className="heading-dark">
              Why Choose our Healthcare Software Development Company
            </h2>
            <p className="text-500">
              We understand the unique needs of the healthcare industry and
              translate them into robust, secure, and user-friendly software
              solutions. Here’s what sets us apart.
            </p>
          </div>
        </AnimatedWrapper>
        <div className="flex flex-col gap-6">
          <AnimatedWrapper variant={fadeInUp(0.3)}>
            <div className="bg-black/5 rounded-2xl p-8 space-y-5">
              <PlusIcon />
              <p className="text-700">Healthcare Software Team</p>
              <p className="text-500">
                Our team comprises experienced professionals with a deep
                understanding of healthcare workflows and regulations, ensuring
                that your software solutions align seamlessly with the
                complexities of the healthcare industry.
              </p>
            </div>
          </AnimatedWrapper>
          {/* Development Data */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6">
            {DevelopmentData.map((item, index) => (
              <AnimatedWrapper key={index} variant={fadeInUp(0.3)}>
                <div className="bg-black/5 p-6 rounded-2xl space-y-5 h-full">
                  <ArrowIcon className="rotate-45" />
                  <p className="text-700">{item?.title}</p>
                </div>
              </AnimatedWrapper>
            ))}
          </div>
        </div>
        {/* Tech Stack section */}
        <TechStack />
      </div>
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
        {/* faq section */}
        <FaqSection />
      </div>
    </div>
  );
}

export default page;
