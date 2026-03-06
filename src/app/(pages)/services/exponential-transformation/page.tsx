import {
  ArrowIcon,
  EtDigitalServiceImage1,
  EtDigitalServiceImage2,
  EtHeroServiceImage,
  EtSmarterServiceImage,
} from "@/assets";
import { fadeInUp, zoomIn } from "@/components/ui/Variants";
import {
  ExponentialTransformationData,
  ServicesWeOfferData,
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
const ExponentialLeap = dynamic(() => import("@/components/ExponentialLeap"), {
  ssr: true,
});
const BookingCard = dynamic(() => import("@/components/BookingCard"), {
  ssr: true,
});

function page() {
  return (
    <div className="rounded-b-2xl bg-white flex flex-col gap-6 sm:gap-10 lg:gap-16 py-10">
      <div className="flex flex-col gap-6 sm:gap-10 lg:gap-16 container mx-auto px-4">
        {/* Exponential Transformation section */}
        <AnimatedWrapper variant={zoomIn(0.2)}>
          <div className="space-y-5 sm:space-y-10">
            <AnimatedButton name="Exponential Transformation" />
            <div>
              <h2 className="heading-dark">Exponential Transformation:</h2>
              <h2 className="heading-dark">
                Reimagining Growth in a Digital-First World
              </h2>
            </div>
            <p className="text-500">
              Break free from incremental change. We help you redesign your
              entire business for 10x growth, powered by the future of
              technology.
            </p>
          </div>
        </AnimatedWrapper>
        {/* Hero section */}
        <div className="grid lg:flex gap-6">
          <AnimatedWrapper variant={zoomIn(0.2)} className="lg:w-[55%]">
            <CustomImage
              src={EtHeroServiceImage.src}
              alt={"Services"}
              className="w-full h-full object-cover rounded-xl"
            />
          </AnimatedWrapper>
          <AnimatedWrapper variant={zoomIn(0.2)} className="lg:w-[45%]">
            <div className="space-y-5 sm:space-y-10">
              <div className="space-y-3">
                <p className="text-500">
                  Are your digital transformation efforts delivering only
                  incremental gains when you need exponential leaps? At Mighty
                  Tech, we understand that true transformation isn't just about
                  adopting new tech; it's about fundamentally rethinking how you
                  operate, what you offer, and where you compete.
                </p>
                <p className="text-500">
                  Our unique Exponential Transformation framework helps you
                  unlock unparalleled growth by redesigning your core processes
                  and strategically embedding cutting-edge technologies like AI,
                  IoT, and Blockchain.
                </p>
              </div>
              <Button name="Rethink Your Roadmap" />
            </div>
          </AnimatedWrapper>
        </div>
        {/* our client section  */}
        <OurClient />
        {/* Beyond Digital section  */}
        <div className="space-y-5 sm:space-y-10">
          <AnimatedWrapper
            variant={zoomIn(0.2)}
            className="space-y-5 sm:space-y-10"
          >
            <div>
              <h2 className="heading-dark">Beyond Digital:</h2>
              <h2 className="heading-dark">
                Why Exponential is the New Imperative
              </h2>
            </div>
            <div className="space-y-3">
              <p className="text-500">
                Many companies invest heavily in "digital transformation" only
                to find themselves with siloed systems, complex processes, and
                minimal impact on their bottom line. Traditional digital
                upgrades often automate broken processes rather than fixing
                them, leading to marginal improvements. True competitive
                advantage in today's rapid world demands a bolder vision:
              </p>
              <p className="text-500">
                <span className="text-black">Exponential Transformation.</span>{" "}
                It's about moving beyond merely digitizing existing workflows to
                fundamentally redesigning them for maximum impact and then
                automating with the most powerful tools available.
              </p>
            </div>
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
        {/* Services We Offer section */}
        <AnimatedWrapper
          variant={zoomIn(0.2)}
          className="space-y-5 sm:space-y-10"
        >
          <AnimatedButton name="Services We Offer" />
          <h2 className="heading-dark">
            The ScaleX Framework: Your Blueprint for High Impact AI & Tech Use
            Cases
          </h2>
          <p className="text-500">
            We don't just implement technology; we redefine possibilities.
          </p>
        </AnimatedWrapper>
        {/*Columns layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {ServicesWeOfferData.map((item, index) => (
            <AnimatedWrapper
              variant={fadeInUp(0.3)}
              key={index}
              className={`bg-black/5 rounded-xl p-6 flex flex-col gap-6 justify-between ${
                index === 2 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <p className="text-700 rounded-full border border-black min-w-10 min-h-10 flex items-center justify-center">
                    {item?.number}
                  </p>
                  <h3 className="text-700">{item?.title}</h3>
                </div>
                <div className="space-y-2">
                  <p className="text-500">
                    <span className="text-black">{item?.descriptiondark} </span>
                    {item?.description}
                  </p>
                  <p className="text-500">
                    <span className="text-black">{item?.footnotedark} </span>
                    {item?.footnote}
                  </p>
                </div>
              </div>
            </AnimatedWrapper>
          ))}
        </div>
      </div>
      {/* Exponential Leap section */}
      <ExponentialLeap />
      {/* Smarter Automation section  */}
      <div className="container mx-auto px-4 space-y-5 sm:space-y-10">
        <AnimatedButton name="Smarter Automation" />
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-10 items-center">
          <div className="xl:col-span-2">
            <AnimatedWrapper
              variant={fadeInUp(0.3)}
              className="space-y-5 sm:space-y-10"
            >
              <h2 className="heading-dark">Special Spotlight: Agentic AI</h2>
              <div className="space-y-4">
                <h3 className="sub-heading-dark">
                  What is Agentic AI, anyway?
                </h3>
                <p className="text-500">
                  Imagine an AI that’s not just automating tasks, but
                  proactively thinking, adapting, and solving problems on its
                  own—much like your best employees, but 24/7 and at scale.
                </p>
                <p className="text-500">
                  At Mighty Tech, we specialize in building Agentic AI
                  solutions:
                </p>
                <p className="text-500">
                  <span className="text-black">Smart & Autonomous: </span>
                  These aren’t passive AIs. They're proactive agents that
                  continuously learn and optimize your business processes.
                </p>
                <p className="text-500">
                  <span className="text-black">Personalized: </span>
                  Fully tailored to your unique business operations and
                  strategic needs.
                </p>
                <p className="text-500">
                  <span className="text-black">Scalable: </span>
                  They grow smarter and more capable as your business grows,
                  solving challenges before you even notice them.
                </p>
                <p className="text-black-400">
                  Ready to see what Agentic AI can do for your business?
                </p>
              </div>
              <Button name="Let’s Chat About Agentic AI" />
            </AnimatedWrapper>
          </div>
          <AnimatedWrapper variant={fadeInUp(0.3)} className="xl:col-span-1">
            <CustomImage
              src={EtSmarterServiceImage.src}
              alt={"Services"}
              className="w-full h-full object-cover rounded-xl"
            />
          </AnimatedWrapper>
        </div>
      </div>
      <BookingCard
        title={"ScaleX Workshop: Your First Step Towards Exponential Impact"}
        description={[
          `Curious about how these exponential technologies can specifically transform your organization? Our ScaleX Workshop is designed for exactly that.
          In this focused, one-day session, we'll collaboratively explore and identify high-impact use cases relevant to your business, helping you prioritize
          where AI and other exponential technologies can deliver the most significant advantage. It's the fastest way to move from curiosity to a clear,
          actionable roadmap.`,
        ]}
        buttoname={"Book Your High-Impact ScaleX Workshop"}
      />
      <div className="flex flex-col gap-6 sm:gap-10 lg:gap-16 container mx-auto px-4">
        {/* Exponential Transformation section */}
        <div className="grid lg:grid-cols-2 gap-6 items-center">
          <AnimatedWrapper
            variant={fadeInUp(0.2)}
            className="space-y-5 sm:space-y-10"
          >
            <AnimatedButton name="Exponential Transformation" />
            <h2 className="heading-dark">
              Is Exponential Transformation Right For Your Business?
            </h2>
            <p className="text-500">
              If you're a leader or organization grappling with any of these
              challenges, our Exponential Transformation services are designed
              for you:
            </p>
          </AnimatedWrapper>
          <div className="grid sm:grid-cols-2 gap-6 items-center">
            {/* Left Column: 2 items */}
            <div className="space-y-6">
              {ExponentialTransformationData.slice(0, 2).map((item, index) => (
                <AnimatedWrapper
                  variant={fadeInUp(0.2)}
                  key={index}
                  className="space-y-4"
                >
                  <div className="bg-black/5 p-6 rounded-xl space-y-4">
                    <ArrowIcon className="rotate-45" />
                    <p className="text-black-400">{item?.title}</p>
                  </div>
                </AnimatedWrapper>
              ))}
            </div>
            {/* Right Column: 3 items */}
            <div className="space-y-6">
              {ExponentialTransformationData.slice(2).map((item, index) => (
                <AnimatedWrapper
                  variant={fadeInUp(0.2)}
                  key={index}
                  className="space-y-4"
                >
                  <div className="bg-black/5 p-6 rounded-xl space-y-4">
                    <ArrowIcon className="rotate-45" />
                    <p className="text-black-400">{item?.title}</p>
                  </div>
                </AnimatedWrapper>
              ))}
            </div>
          </div>
        </div>
        {/* testimonial section */}
        <Testimonial />
        {/* newslatter section */}
        <NewsLatter
          title={"Transform Your Business. Exponentially."}
          description={
            "Don't just adapt to the future, define it. Let's discuss how Mighty Tech can guide your next great leap."
          }
          buttoname1={"Schedule Your Transformation Consultation"}
        />
        {/* faq section */}
        <FaqSection />
      </div>
    </div>
  );
}

export default page;
