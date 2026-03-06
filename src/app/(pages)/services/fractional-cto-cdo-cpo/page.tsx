import {
  FractionalExecutiveImage,
  FractionalHeroImage,
  FractionalPerfectImage,
  FractionalServicesImage,
} from "@/assets";
import { fadeInUp, zoomIn } from "@/components/ui/Variants";
import {
  BenefitsFractionalLeadershipData,
  CtoCpoData,
  FractionalLeadershipModelData,
  MightyTechAdvantageData,
  OutcomesData,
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
const BookingCard = dynamic(() => import("@/components/BookingCard"), {
  ssr: true,
});
const Testimonial = dynamic(() => import("@/components/Testimonial"), {
  ssr: true,
});
const FaqSection = dynamic(() => import("@/components/FaqSection"), {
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
          <AnimatedButton name="Digital Products" />
          <h2 className="heading-dark">
            Your C-Suite Leadership, On-Demand: Fractional CTO, CPO, & CDO
            Services
          </h2>
          <p className="text-500">
            Gain strategic tech, product, and digital expertise without the
            overhead of a full-time executive. Focus on your core; we’ll lead
            your innovation.
          </p>
        </AnimatedWrapper>
        <div className="grid lg:flex gap-6">
          {/* Services section */}
          <AnimatedWrapper variant={zoomIn(0.2)} className="lg:w-[55%]">
            <CustomImage
              src={FractionalHeroImage.src}
              alt={"Services"}
              className="w-full h-full object-cover rounded-xl"
            />
          </AnimatedWrapper>
          <AnimatedWrapper
            variant={zoomIn(0.2)}
            className="space-y-5 sm:space-y-10 lg:w-[45%]"
          >
            <p className="text-500">
              WEvery ambitious company needs strong leadership to navigate the
              complex world of technology, product development, & digital
              strategy. But for many startups, scale-ups, or companies focusing
              on their core business, a full-time Chief Technology Officer,
              Chief Product Officer, or Chief Digital Officer isn't always
              feasible or necessary. Mighty Tech bridges this gap. We embed
              ourselves as your Fractional CTO, CPO, or CDO, providing the
              visionary leadership, strategic guidance, and hands-on execution
              needed to achieve your goals, efficiently and effectively.
            </p>
            <Button name="Get C-Suite Leadership, On-Demand" />
          </AnimatedWrapper>
        </div>
        {/* Our Client section */}
        <OurClient />
        {/* Your First Step section */}
        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatedWrapper
            variant={zoomIn(0.2)}
            className="space-y-5 sm:space-y-10"
          >
            <h2 className="heading-dark">
              Why a Full-Time C-Level Executive Might Not Be Your First Step
            </h2>
            <div className="space-y-3">
              <p className="text-500">
                You have a brilliant idea, a growing business, or a vision for
                digital transformation. What you might not have is the budget
                for a top-tier executive salary, or perhaps the consistent need
                for a full-time C-level role right now. Hiring the wrong leader,
                or simply delaying crucial strategic direction, can be
                incredibly costly.
              </p>
              <p className="text-500">
                This is where the Fractional Executive model shines, offering a
                flexible and cost-effective alternative to access seasoned
                leadership precisely when and how you need it.
              </p>
            </div>
          </AnimatedWrapper>
          <AnimatedWrapper variant={zoomIn(0.2)}>
            <CustomImage
              src={FractionalExecutiveImage.src}
              alt={"Services"}
              className="w-full h-full object-cover rounded-xl"
            />
          </AnimatedWrapper>
        </div>
      </div>
      {/* Fractional Leadership Model section */}
      <div className="bg-black py-14 relative overflow-hidden">
        <div className="container mx-auto space-y-5 sm:space-y-10 px-4">
          <AnimatedWrapper
            variant={zoomIn(0.2)}
            className="space-y-5 sm:space-y-10"
          >
            <AnimatedButton
              name="Fractional Leadership Model"
              color="bg-white"
            />
            <h2 className="heading-white">
              Beyond Advice: We Lead, Execute, and Deliver Outcomes
            </h2>
            <p className="body-text-white-normal">
              Beyond Advice: We Lead, Execute, and Deliver Outcomes We don't
              just offer recommendations; we become an integral part of your
              team, driving your tech, product, or digital vision forward.
            </p>
          </AnimatedWrapper>
          <div className="grid lg:grid-cols-2 gap-6">
            {FractionalLeadershipModelData.map((item, index) => (
              <AnimatedWrapper
                key={index}
                variant={zoomIn(0.2)}
                className="bg-white/15 rounded-xl p-6 space-y-6"
              >
                <h3 className="sub-heading-white">{item.title}</h3>
                <div className="space-y-3">
                  {item.description.map((desc, i) => {
                    const [label, rest] = desc.split(/:(.+)/);

                    return (
                      <p key={i} className="body-text-white-normal">
                        {rest ? (
                          <>
                            <span className="text-white">{label}:</span>
                            {rest}
                          </>
                        ) : (
                          desc
                        )}
                      </p>
                    );
                  })}
                </div>
              </AnimatedWrapper>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-6 sm:gap-10 lg:gap-16 container mx-auto px-4">
        {/* Benefits from Fractional Leadership section */}
        <AnimatedWrapper variant={zoomIn(0.2)}>
          <div className="space-y-5 sm:space-y-10">
            <AnimatedButton name="Benefits from Fractional Leadership" />
            <h2 className="heading-dark">
              Ideal for Ambitious Companies Ready for Strategic Growth
            </h2>
            <p className="text-500">
              Our Fractional CTO, CPO, and CDO services are perfectly suited for
              a range of organizations, including:
            </p>
          </div>
        </AnimatedWrapper>
        <div className="grid md:grid-cols-2 gap-6">
          {BenefitsFractionalLeadershipData.map((item, index) => (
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
        {/* CTO and CPO Services section */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-2 lg:divide-x-2 lg:divide-y-0 divide-y-2">
          {CtoCpoData.map((item, index) => (
            <AnimatedWrapper
              variant={zoomIn(0.2)}
              key={index}
              className={`flex flex-col justify-between gap-8 ${
                index === 1 ? "lg:pl-3 lg:pt-0 pt-3" : ""
              }`}
            >
              <div className="space-y-6">
                <AnimatedButton name={item.heading} />
                <div className="space-y-4">
                  <h2 className="heading-dark">{item.title}</h2>
                  <h3 className="sub-heading-dark">{item.subtitle}</h3>
                  <p className="text-500">{item.description}</p>
                  <h3 className="sub-heading-dark">{item.label}</h3>
                </div>
                <ul className="space-y-4">
                  {item.points.map((point, idx) => (
                    <li key={idx}>
                      <span className="text-black-400 !font-semibold">
                        {point.title} –{" "}
                      </span>
                      <span className="text-500">{point.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Button name={item.buttonText} />
            </AnimatedWrapper>
          ))}
        </div>
      </div>
      {/* Own Outcomes section */}
      <div className="bg-black py-14 relative overflow-hidden">
        <div className="container mx-auto space-y-5 sm:space-y-10 px-4">
          <AnimatedWrapper
            variant={fadeInUp(0.3)}
            className="space-y-5 sm:space-y-10"
          >
            <h2 className="heading-white">
              We Don’t Just Consult—We Own Outcomes
            </h2>
            <p className="body-text-white-normal">
              What sets us apart is simple: we act like owners. We don’t just
              give you advice and walk away—we become part of your team,
              accountable for results, helping you:
            </p>
          </AnimatedWrapper>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {OutcomesData.map((item, index) => (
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
          <p className="body-text-white-normal">
            Whether it's building your first MVP, scaling your tech stack, or
            managing a full-blown digital transformation, we’ve got your back.
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-6 sm:gap-10 lg:gap-16 container mx-auto px-4">
        {/* Mighty Tech Advantage section */}
        <div className="space-y-6 sm:space-y-10 lg:space-y-14">
          <AnimatedWrapper
            variant={zoomIn(0.2)}
            className="space-y-5 sm:space-y-10"
          >
            <AnimatedButton name="Mighty Tech Advantage" />
            <h2 className="heading-dark">
              Why Mighty Tech for Your Fractional Executive Needs?
            </h2>
            <p className="text-500">
              Choosing a fractional leader means choosing a trusted advisor who
              can truly impact your trajectory. At Mighty Tech, our fractional
              executives bring:
            </p>
          </AnimatedWrapper>
          {/* Mighty Tech Advantage Data */}
          <div className="grid md:grid-cols-2 gap-6">
            {MightyTechAdvantageData.map((item, index) => (
              <AnimatedWrapper
                key={index}
                variant={zoomIn(0.2)}
                className="bg-black/5 rounded-2xl p-6 h-full space-y-4"
              >
                <div className="flex gap-4 items-center">
                  <p className="text-700 border border-black min-h-10 min-w-10 rounded-full flex items-center justify-center">
                    {item?.number}
                  </p>
                  <p className="text-700">{item?.title}</p>
                </div>
                <p className="text-500">{item?.description}</p>
              </AnimatedWrapper>
            ))}
          </div>
        </div>
        {/* Who This Is Perfect section */}
        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatedWrapper
            variant={zoomIn(0.2)}
            className="space-y-5 sm:space-y-10"
          >
            <h2 className="heading-dark">Who This Is Perfect For</h2>
            <div className="space-y-3">
              <p className="text-500">
                Early-stage startups who need senior leadership but can’t hire
                full-time yet
              </p>
              <p className="text-500">
                Founders juggling too many roles (we see you 👋)
              </p>
              <p className="text-500">
                Product or tech teams hitting a strategic wall
              </p>
              <p className="text-500">
                Mid-size companies modernizing outdated systems
              </p>
              <p className="text-500">
                ACompanies exploring AI, automation, or other emerging tech -
                and don’t know where to start
              </p>
            </div>
          </AnimatedWrapper>
          <AnimatedWrapper variant={zoomIn(0.2)}>
            <CustomImage
              src={FractionalPerfectImage.src}
              alt={"Services"}
              className="w-full h-full object-cover rounded-xl"
            />
          </AnimatedWrapper>
        </div>
        {/* Bonus section */}
        <AnimatedWrapper
          variant={fadeInUp(0.2)}
          className="space-y-5 sm:space-y-10"
        >
          <h2 className="heading-dark">
            Bonus: We're Already Product & Tech Builders
          </h2>
          <div className="space-y-3">
            <p className="text-500">
              The best part? If you’re already working with us on Product
              Development or Exponential Transformation, bringing in our
              fractional leadership just makes the whole experience smoother.
            </p>
            <p className="text-500">
              You’ll have strategy and execution handled by the same team,
              ensuring full alignment from whiteboard to launch.
            </p>
          </div>
        </AnimatedWrapper>
        {/* Let’s Build This section */}
        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatedWrapper variant={zoomIn(0.2)}>
            <CustomImage
              src={FractionalPerfectImage.src}
              alt={"Services"}
              className="w-full h-full object-cover rounded-xl"
            />
          </AnimatedWrapper>
          <AnimatedWrapper
            variant={zoomIn(0.2)}
            className="space-y-5 sm:space-y-10"
          >
            <h2 className="heading-dark">Let’s Build This - The Right Way</h2>
            <div className="space-y-3">
              <p className="text-500">
                Looking for a partner who’s fully invested in your success?
              </p>
              <p className="text-500">
                Let’s figure out what your product—or transformation—needs, and
                make it happen, together.
              </p>
            </div>
            <Button name="Book Your Discovery Call Now" />
          </AnimatedWrapper>
        </div>
      </div>
      {/* BookingCard section */}
      <BookingCard
        animatoncontent={"Exponential Leap"}
        title={
          "Fractional CTO & CPO Services That Feel In-House—Without the Overhead"
        }
        description={[
          `Not ready to hire a full-time CTO or CPO—but still need someone who’ll think, lead, and act like one? That’s exactly where we come in.`,
          `At Mighty Tech, our Fractional CTO & CPO services are built for companies that want experienced leadership to steer their tech and product
          strategy—without the executive price tag. We roll up our sleeves, take accountability, and lead your team as if your product or platform was our own.`,
          `No fluff. No generic advice. Just real leadership that drives results.`,
        ]}
        buttoname={"Book a Free Strategy Call"}
      />
      <div className="flex flex-col gap-6 sm:gap-10 lg:gap-16 container mx-auto px-4">
        {/* Fractional Leadership section */}
        <div className="grid lg:flex gap-6">
          <AnimatedWrapper
            variant={zoomIn(0.2)}
            className="space-y-5 sm:space-y-10 lg:w-[55%]"
          >
            <h2 className="heading-dark">Why Fractional Leadership Works</h2>
            <div className="space-y-3">
              <p className="text-500">
                Startups and growing teams often need senior product or tech
                leadership before they’re ready for full-time hires. Or maybe
                your team just needs a fresh strategic push to move forward.
                That’s where we shine.
              </p>
              <p className="text-500">
                You get hands-on strategic leadership - not a{" "}
                <span className="text-black">“deck and disappear” </span>
                consultant.
              </p>
              <p className="text-500">
                We bring in frameworks, structure, and systems you can build on.
              </p>
              <p className="text-500">
                We move fast, act like insiders, and help you avoid expensive
                mistakes.
              </p>
              <p className="text-500">
                And yes—we’re in your Slack, your standups, and on speed dial
                when you need us.
              </p>
            </div>
          </AnimatedWrapper>
          <AnimatedWrapper variant={zoomIn(0.2)} className="lg:w-[45%]">
            <CustomImage
              src={FractionalServicesImage.src}
              alt={"Services"}
              className="w-full h-full object-cover rounded-xl"
            />
          </AnimatedWrapper>
        </div>
        {/* testimonial section */}
        <Testimonial />
        {/* newslatter section */}
        <NewsLatter
          title={"Ready for Executive-Level Guidance?"}
          description={
            "Don't let a leadership gap slow your progress. Partner with Mighty Tech and accelerate your vision."
          }
          buttoname1={"Book a Free Leadership Consultation"}
        />
        {/* faq section */}
        <FaqSection />
      </div>
    </div>
  );
}

export default page;
