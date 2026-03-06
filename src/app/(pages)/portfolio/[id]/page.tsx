"use client";
import { ArrowIcon } from "@/assets";
import { fadeInUp, zoomIn } from "@/components/ui/Variants";
import { PortfolioListData } from "@/data/PortfolioData";
import { ROUTES } from "@/utils/Constant";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useParams } from "next/navigation";

const NewsLatter = dynamic(() => import("@/components/NewsLatter"), {
  ssr: true,
});
const FaqSection = dynamic(() => import("@/components/FaqSection"), {
  ssr: true,
});
const Testimonial = dynamic(() => import("@/components/Testimonial"), {
  ssr: true,
});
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

function Page() {
  const params = useParams();

  const findViewData = PortfolioListData.filter(
    (item) => item?.href?.toLocaleLowerCase() === params.id
  );

  const latestPortfolio = PortfolioListData.filter(
    (item) => item?.href?.toLocaleLowerCase() !== params.id
  );

  if (!findViewData?.length) {
    return (
      <div className="container mx-auto px-4 py-10">
        <h2 className="heading-dark">Portfolio Not Found</h2>
        <p className="body-text-dark-normal">
          The portfolio you are looking for does not exist.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-b-2xl bg-white flex flex-col gap-6 sm:gap-10 lg:gap-16 py-10">
      {findViewData.map((item, index) => (
        <div key={index} className="flex flex-col gap-6 sm:gap-10 lg:gap-16">
          {/* hero content */}
          <div className="grid lg:grid-cols-2 gap-4 container mx-auto px-4">
            <AnimatedWrapper variant={zoomIn(0.2)}>
              <div className="space-y-5 sm:space-y-10">
                <AnimatedButton name="Our Core Value" />
                <h2 className="heading-dark">{item?.sections[0]?.title}</h2>
                <div className="space-y-6">
                  <p
                    className="text-500"
                    dangerouslySetInnerHTML={{
                      __html: item?.sections[0]?.description,
                    }}
                  />
                  <div className="xs:flex grid gap-4">
                    <div className="space-y-4">
                      <p className="text-500">Client</p>
                      <p className="text-black-400 bg-black/5 px-4 py-1.5 rounded-full w-fit">
                        {item?.sections[0]?.projectname}
                      </p>
                    </div>
                    <div className="space-y-4">
                      <p className="text-500">{item?.sections[0]?.service}</p>
                      <div className="flex flex-wrap gap-2">
                        {item.tag.map((tag, i) => (
                          <p
                            key={i}
                            className="text-black-400 bg-black/5 px-4 py-1.5 rounded-full"
                          >
                            {tag}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <Button name="Live Site Preview" />
              </div>
            </AnimatedWrapper>
            <AnimatedWrapper variant={zoomIn(0.2)}>
              <div>
                <CustomImage
                  src={item?.sections[0]?.image?.src}
                  alt={item?.sections[0]?.alt}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            </AnimatedWrapper>
          </div>
          {/* Mission section  */}
          {item?.sections?.[1] ? (
            <div className="bg-black">
              <AnimatedWrapper variant={zoomIn(0.2)}>
                <div className="container mx-auto px-4 py-10 space-y-6 sm:space-y-10">
                  <h2 className="heading-white">
                    {item?.sections?.[1]?.title}
                  </h2>

                  {item?.sections?.map((section, index) => {
                    const isMatch =
                      section.title === item?.sections?.[1]?.title;
                    return isMatch && section.description ? (
                      <div key={index} className="space-y-4">
                        {section.description.map((desc, i) => (
                          <p key={i} className="body-text-white-normal">
                            {desc}
                          </p>
                        ))}
                      </div>
                    ) : null;
                  })}

                  <div>
                    <CustomImage
                      src={item?.sections?.[1]?.image?.src}
                      alt="CoverEventBazaar"
                      className="w-full h-full object-cover rounded-3xl"
                    />
                  </div>
                </div>
              </AnimatedWrapper>
            </div>
          ) : null}
          <div className="flex flex-col gap-6 sm:gap-10 lg:gap-16 container mx-auto px-4">
            {/* The Challenges section  */}
            {item?.sections?.[2] ? (
              <div className="flex flex-col gap-6 sm:gap-10">
                <AnimatedWrapper variant={zoomIn(0.2)}>
                  <div className="space-y-6 md:space-y-10">
                    <h2 className="heading-dark">
                      {item?.sections?.[2]?.title}
                    </h2>
                    <p className="text-500">
                      {item?.sections?.[2]?.description}
                    </p>
                  </div>
                </AnimatedWrapper>
                <div className="flex flex-col gap-5">
                  {item?.sections[2]?.challeges?.map(
                    (challenge, challengeIndex) => (
                      <AnimatedWrapper
                        key={challengeIndex}
                        variant={zoomIn(0.2)}
                      >
                        <div className="bg-black/5 p-6 rounded-2xl space-y-6">
                          <p className="text-700">{challenge?.title}</p>
                          <p className="text-500">{challenge?.description}</p>
                        </div>
                      </AnimatedWrapper>
                    )
                  )}
                </div>
                <AnimatedWrapper variant={zoomIn(0.2)}>
                  <CustomImage
                    src={item?.sections?.[2]?.image.src}
                    alt={"WebEventBazaar"}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </AnimatedWrapper>
              </div>
            ) : null}
            <AnimatedWrapper variant={zoomIn(0.2)}>
              <hr className="border" />
            </AnimatedWrapper>
            {/* Typography & Colour Palette section */}
            {item?.sections?.[3] ? (
              <div className="flex flex-col gap-6 sm:gap-10">
                <AnimatedWrapper variant={zoomIn(0.2)}>
                  <div className="space-y-6 md:space-y-10">
                    <h2 className="heading-dark">
                      {item?.sections?.[3]?.title}
                    </h2>
                    <p className="text-500">
                      {item?.sections?.[3]?.description}
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      {item?.sections?.[3]?.images?.map((img, imgIndex) => (
                        <AnimatedWrapper key={imgIndex} variant={zoomIn(0.2)}>
                          <CustomImage
                            src={img?.src}
                            alt={`ColourPalette-${imgIndex + 1}`}
                            className="w-full h-full object-cover rounded-xl"
                          />
                        </AnimatedWrapper>
                      ))}
                    </div>
                    <p className="text-500">
                      {item?.sections?.[3]?.subDescription}
                    </p>
                  </div>
                </AnimatedWrapper>
              </div>
            ) : null}
            <AnimatedWrapper variant={zoomIn(0.2)}>
              <hr className="border" />
            </AnimatedWrapper>
            {/* The Result section */}
            {item?.sections?.[4] ? (
              <AnimatedWrapper variant={zoomIn(0.2)}>
                <div className="space-y-6 md:space-y-10">
                  <h2 className="heading-dark">{item?.sections?.[4]?.title}</h2>
                  <p className="text-500">{item?.sections?.[4]?.description}</p>
                </div>
              </AnimatedWrapper>
            ) : null}
          </div>
          {/* The Result section scroll */}
          {item?.sections[4] ? (
            <div className="relative overflow-hidden w-full space-y-5">
              {/* LEFT & RIGHT GRADIENT OVERLAYS */}
              <div className="pointer-events-none absolute top-0 left-0 h-full w-[20%] bg-gradient-to-r from-white/70 via-white/10 z-10" />
              <div className="pointer-events-none absolute top-0 right-0 h-full w-[20%] bg-gradient-to-l from-white/70 via-white/10 z-10" />

              {/* Scrollable Image Sections */}
              {(() => {
                const appPages = ["Goodlii", "GPTW"];
                const isAppPage = appPages.includes(item?.title);
                const allImages = item?.sections[4]?.images || [];
                const imageCount = isAppPage ? 10 : 10;
                const selectedImages = allImages.slice(0, imageCount);

                const firstHalf = selectedImages.slice(
                  0,
                  Math.ceil(selectedImages.length / 2)
                );
                const secondHalf = selectedImages.slice(
                  Math.ceil(selectedImages.length / 2)
                );

                return (
                  <>
                    {/* Top Scroll (Left to Right) */}
                    <motion.div
                      className="flex w-max gap-5"
                      animate={{ x: ["0%", "-50%"] }}
                      transition={{
                        repeatType: "loop",
                        repeat: Infinity,
                        duration: 50,
                        ease: "linear",
                      }}
                    >
                      {[
                        ...firstHalf,
                        ...firstHalf,
                        ...firstHalf,
                        ...firstHalf,
                      ].map((src, i) => (
                        <div
                          key={i}
                          className={`flex-shrink-0 ${
                            isAppPage
                              ? "w-[25vw] xs:w-[20vw]] lg:w-[10vw]"
                              : "w-[80vw] sm:w-[50vw] lg:w-[33.3333vw]"
                          }`}
                        >
                          <CustomImage
                            src={src.src}
                            alt={`screenshot-${i}`}
                            className="w-full h-full object-cover rounded-xl"
                          />
                        </div>
                      ))}
                    </motion.div>

                    {/* Bottom Scroll (Right to Left - Reversed) */}
                    <motion.div
                      className="flex w-max gap-5"
                      animate={{ x: ["-50%", "0%"] }}
                      transition={{
                        repeatType: "loop",
                        repeat: Infinity,
                        duration: 50,
                        ease: "linear",
                      }}
                    >
                      {[
                        ...secondHalf,
                        ...secondHalf,
                        ...secondHalf,
                        ...secondHalf,
                      ].map((src, i) => (
                        <div
                          key={i}
                          className={`flex-shrink-0 ${
                            isAppPage
                              ? "w-[25vw] xs:w-[20vw]] lg:w-[10vw]"
                              : "w-[80vw] sm:w-[50vw] lg:w-[33.3333vw]"
                          }`}
                        >
                          <CustomImage
                            src={src.src}
                            alt={`screenshot-reverse-${i}`}
                            className="w-full h-full object-cover rounded-xl"
                          />
                        </div>
                      ))}
                    </motion.div>
                  </>
                );
              })()}
            </div>
          ) : null}
          {/* Recant Design section */}
          <div className="bg-black">
            <div className="container mx-auto px-4 py-10 space-y-6 sm:space-y-10">
              <div className="grid lg:grid-cols-3 gap-6 justify-between items-end">
                <AnimatedWrapper
                  className="lg:col-span-2 "
                  variant={zoomIn(0.2)}
                >
                  <div className="space-y-6 md:space-y-10">
                    <h2 className="heading-white">Recant Design </h2>
                    <p className="body-text-white-normal">
                      We create intuitive, user-centric designs that not only
                      look great but also deliver results. Each project tells a
                      story of creativity, strategy, and purpose—crafted to make
                      an impact.
                    </p>
                  </div>
                </AnimatedWrapper>
                <AnimatedWrapper
                  className="flex lg:justify-end"
                  variant={zoomIn(0.2)}
                >
                  <Button name="See All Projects" />
                </AnimatedWrapper>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {latestPortfolio?.slice(0, 4).map((item, index) => (
                  <AnimatedWrapper key={index} variant={fadeInUp(0.3)}>
                    <Link
                      href={`${ROUTES.pages.portfolio}/${item.href}`}
                      className="group space-y-5"
                    >
                      <div className="relative rounded-xl overflow-hidden cursor-pointer">
                        <CustomImage
                          src={item?.image?.src || ""}
                          alt={item.title}
                          className="w-full h-full object-cover rounded-xl"
                        />
                        <div className="absolute top-5 right-5">
                          <p className="bg-white rounded-full w-6 xs:w-8 h-6 xs:h-8 shadow relative overflow-hidden">
                            <ArrowIcon className="size-4 xs:size-5 text-black arrow-out absolute left-1 top-1 xs:left-1.5 xs:top-1.5" />
                            <ArrowIcon className="size-4 xs:size-5 text-black arrow-in absolute left-1 top-1 xs:left-1.5 xs:top-1.5 opacity-0 group-hover:opacity-100" />
                          </p>
                        </div>
                        <div className="flex gap-2 absolute bottom-4 left-3">
                          {item?.tag?.map((tag, i) => (
                            <p
                              key={i}
                              className="btn-text-white bg-black/40 px-4 py-1 rounded-full"
                            >
                              {tag}
                            </p>
                          ))}
                        </div>
                      </div>
                      <h4 className="sub-heading-white">{item.title}</h4>
                    </Link>
                  </AnimatedWrapper>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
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

export default Page;
