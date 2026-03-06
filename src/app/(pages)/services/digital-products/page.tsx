import {
  DpHeroServiceImage,
  EtDigitalServiceImage1,
  EtDigitalServiceImage2,
} from "@/assets";
import { fadeInUp, zoomIn } from "@/components/ui/Variants";
import {
  AdvantageData,
  DigitalProductExpertiseData,
  TypesOfProductsData,
} from "@/data/CommanData";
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
const Button = dynamic(() => import("@/components/ui/Button"), {
  ssr: true,
});
const CustomImage = dynamic(() => import("@/components/ui/CustomImage"), {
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
const OurClient = dynamic(() => import("@/components/OurClient"), {
  ssr: true,
});
const TechStack = dynamic(() => import("@/components/TechStack"), {
  ssr: true,
});

function page() {
  return (
    <div className="rounded-b-2xl bg-white flex flex-col gap-6 sm:gap-10 lg:gap-16 py-10">
      <div className="flex flex-col gap-6 sm:gap-10 lg:gap-16 container mx-auto px-4">
        {/* Digital Products section */}
        <AnimatedWrapper variant={zoomIn(0.2)}>
          <div className="space-y-5 sm:space-y-10">
            <AnimatedButton name="Digital Products" />
            <h2 className="heading-dark">
              Digital Product Development - From Vision to Value
            </h2>
            <p className="text-500">
              Building impactful web, mobile, AI, and SaaS products that stand
              out and scale.
            </p>
          </div>
        </AnimatedWrapper>
        {/* Hero section */}
        <div className="grid lg:flex gap-6">
          <AnimatedWrapper variant={zoomIn(0.2)} className="lg:w-[55%]">
            <CustomImage
              src={DpHeroServiceImage.src}
              alt={"Services"}
              className="w-full h-full object-cover rounded-xl"
            />
          </AnimatedWrapper>
          <AnimatedWrapper variant={zoomIn(0.2)} className="lg:w-[45%]">
            <div className="space-y-5 sm:space-y-10 ">
              <div className="space-y-3">
                <p className="text-500">
                  Got a groundbreaking idea but need the technical prowess to
                  bring it to life? At Mighty Tech, we don't just build digital
                  products; we co-create them with you, ensuring they're not
                  only innovative but also deliver tangible business outcomes.
                </p>
                <p className="text-500">
                  Whether it's a revolutionary SaaS platform, a captivating
                  mobile app, or an intelligent AI solution, we're with you
                  every step of the way, from that initial spark to a thriving
                  market presence.
                </p>
              </div>
              <Button name="Bring Your Product Vision to Life" />
            </div>
          </AnimatedWrapper>
        </div>
        {/* our client section  */}
        <OurClient />
        {/* Beyond Code section  */}
        <div className="space-y-5 sm:space-y-10">
          <AnimatedWrapper
            variant={zoomIn(0.2)}
            className="space-y-5 sm:space-y-10"
          >
            <h2 className="heading-dark">
              Beyond Code: Our Holistic Approach to Digital Product Creation
            </h2>
            <p className="text-500">
              Developing a successful digital product in today's dynamic market
              requires more than just coding expertise. It demands a partner who
              understands your business, your users, and the competitive
              landscape. We blend strategic thinking, cutting-edge technology,
              and a user-centric design philosophy to ensure your product isn't
              just built, but built to succeed. We handle the complexity so you
              can focus on your core business.
            </p>
          </AnimatedWrapper>
          <div className="grid md:grid-cols-2 gap-6">
            <AnimatedWrapper variant={zoomIn(0.2)}>
              <CustomImage
                src={EtDigitalServiceImage1.src}
                alt={"Services"}
                className="w-full h-full object-cover rounded-xl"
              />
            </AnimatedWrapper>
            <AnimatedWrapper variant={zoomIn(0.2)}>
              <CustomImage
                src={EtDigitalServiceImage2.src}
                alt={"Services"}
                className="w-full h-full object-cover rounded-xl"
              />
            </AnimatedWrapper>
          </div>
        </div>
        {/* Digital Product Expertise section */}
        <AnimatedWrapper
          variant={zoomIn(0.2)}
          className="space-y-5 sm:space-y-10"
        >
          <AnimatedButton name="Digital Product Expertise" />
          <h2 className="heading-dark">
            Your Growth is Our Metric: Ideal for Innovators and Market Leaders
          </h2>
          <p className="text-500">
            Whether you're a startup with a disruptive idea, an enterprise
            looking to modernize, or a company seeking to leverage emerging
            technologies, Mighty Tech is built to serve your unique needs. We
            thrive on complex challenges and are dedicated to empowering:
          </p>
        </AnimatedWrapper>
        {/*Columns layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {DigitalProductExpertiseData.map((item, index) => (
            <AnimatedWrapper
              variant={fadeInUp(0.3)}
              key={index}
              className={`bg-black/5 rounded-xl p-6 flex flex-col gap-6 justify-between`}
            >
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <p className="text-700 rounded-full border border-black min-w-10 min-h-10 flex items-center justify-center">
                    {item?.number}
                  </p>
                  <h3 className="text-700">{item?.title}</h3>
                </div>
                <p className="text-500">{item?.description}</p>
              </div>
            </AnimatedWrapper>
          ))}
        </div>
      </div>
      {/*Types of Products section */}
      <div className="bg-black py-14 relative overflow-hidden">
        <div className="container mx-auto space-y-5 sm:space-y-10 px-4">
          <AnimatedWrapper
            variant={fadeInUp(0.3)}
            className="space-y-5 sm:space-y-10"
          >
            <AnimatedButton name="Types of Products" color="bg-white" />
            <h2 className="heading-white">
              Types of Digital Products We Love Building
            </h2>
            <p className="body-text-white-normal">
              We love creating successful digital products across sectors:
            </p>
          </AnimatedWrapper>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {TypesOfProductsData.map((item, index) => (
              <AnimatedWrapper
                variant={fadeInUp(0.3)}
                key={index}
                className="bg-white/15 rounded-xl p-6 space-y-6"
              >
                <p className="bg-black w-fit p-2 rounded-lg">{<item.icon />}</p>
                <h4 className="sub-heading-white">{item.title}</h4>
                <p className="body-text-white-normal">{item.description}</p>
              </AnimatedWrapper>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6 sm:gap-10 lg:gap-16 container mx-auto px-4">
        {/* tech stack section */}
        <TechStack />
        {/* Advantage section */}
        <AnimatedWrapper variant={zoomIn(0.2)}>
          <div className="space-y-5 sm:space-y-10">
            <AnimatedButton name="Advantage" />
            <div>
              <h2 className="heading-dark">The Mighty Tech Advantage:</h2>
              <h2 className="heading-dark">
                Partnership, Performance, and Predictable Outcomes
              </h2>
            </div>
            <p className="text-500">
              Choosing a development partner is a critical decision. At Mighty
              Tech, we differentiate ourselves by our unwavering commitment to
              your success, operating not just as a vendor, but as an extension
              of your team.
            </p>
          </div>
        </AnimatedWrapper>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {AdvantageData.map((item, index) => (
            <AnimatedWrapper key={index} variant={zoomIn(0.2)}>
              <div className="bg-black/5 rounded-2xl p-6 h-full space-y-4">
                <div className="flex gap-4 items-center">
                  <span className="bg-primary-500 p-3 text-white rounded-lg">
                    {item.icon}
                  </span>
                  <p className="text-700">{item?.title}</p>
                </div>
                <p className="text-500">{item?.description}</p>
              </div>
            </AnimatedWrapper>
          ))}
        </div>
        {/* testimonial section */}

        <Testimonial />
        {/* newslatter section */}
        <NewsLatter
          title={"Ready to Build Something Mighty?"}
          description={
            "Let's discuss how we can turn your digital product vision into a market-leading reality."
          }
          buttoname1={"Schedule Your Free Product Discovery Call"}
        />
        {/* faq section */}
        <FaqSection />
      </div>
    </div>
  );
}

export default page;
