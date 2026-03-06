"use client";
import { TestimonialsData } from "@/data/CommanData";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import "swiper/css";
import "swiper/css/effect-fade";
import { Autoplay, EffectFade, FreeMode } from "swiper/modules";
import { Swiper, SwiperRef, SwiperSlide } from "swiper/react";
import AnimatedWrapper from "./ui/AnimatedWrapper";
import { fadeInUp } from "./ui/Variants";

const AnimatedButton = dynamic(() => import("@/components/ui/AnimatedButton"), {
  ssr: true,
});
const CustomImage = dynamic(() => import("@/components/ui/CustomImage"), {
  ssr: true,
});
const TextGenerateEffect = dynamic(
  () => import("@/components/ui/TextGenerateEffect"),
  {
    ssr: true,
  }
);

function Testimonial() {
  const swiperRef = useRef<SwiperRef>(null);
  const duration = 2500;

  const [selectedTestimonialIndex, setSelectedTestimonialIndex] = useState(0);

  const handleImageClick = (index: number) => {
    if (swiperRef.current) {
      swiperRef.current.swiper.slideToLoop(index);
    }
  };

  const getVisibleIndices = (currentIndex, length) => {
    const prev = (currentIndex - 1) % length;
    const next = (currentIndex + 1) % length;
    return [prev, currentIndex, next];
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      swiperRef.current?.swiper?.slideNext();
    }, duration + 300);

    return () => clearTimeout(timeout);
  }, [selectedTestimonialIndex]);

  return (
    <div className="space-y-5 sm:space-y-10">
      {/* heading */}
      <AnimatedWrapper variant={fadeInUp(0.3)}>
        <div className="space-y-5 sm:space-y-10">
          <AnimatedButton name="Testimonials" />
          <h2 className="heading-dark">What Our Clients Say</h2>
          <p className="text-500">
            Discover the
            <span className="text-primary-500"> Success Stories</span>{" "}
            technologies of Those We’ve Helped
          </p>
        </div>
      </AnimatedWrapper>
      <AnimatedWrapper variant={fadeInUp(0.3)}>
        <div className="flex items-center gap-10">
          {/* Avtar images */}
          <div className="flex flex-col gap-6 items-center w-24 h-[320px] justify-center relative ">
            {/* Top & bottom blur */}
            <div className="absolute bottom-12 left-0 w-full h-10 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none" />
            {getVisibleIndices(
              selectedTestimonialIndex,
              TestimonialsData.length
            ).map((visibleIndex) => {
              const item = TestimonialsData[visibleIndex];
              const isActive = visibleIndex === selectedTestimonialIndex;

              return (
                <div
                  key={visibleIndex}
                  className={`bg-black/10 cursor-pointer overflow-hidden rounded-full border duration-300 flex justify-center items-center
            ${
              isActive
                ? "w-16 h-16 border-black"
                : "!w-11 !h-11 border-black/20 opacity-60"
            }
          `}
                  onClick={() => handleImageClick(visibleIndex)}
                >
                  <CustomImage src={item?.image.src} alt="NoImage" />
                </div>
              );
            })}
          </div>
          {/* Swiper slider */}
          <Swiper
            ref={swiperRef}
            slidesPerView={1}
            effect={"fade"}
            fadeEffect={{ crossFade: true }}
            pagination={{ clickable: true }}
            modules={[Autoplay, EffectFade, FreeMode]}
            className="mt-swiper w-full"
            loop={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            onSlideChange={(e) => setSelectedTestimonialIndex(e.realIndex)}
          >
            {TestimonialsData.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="space-y-10">
                  <TextGenerateEffect
                    content={item?.description}
                    className="content-text"
                    duration={duration / 2000}
                  />
                  <div className="flex justify-end">
                    <div className="flex gap-2 bg-black/10 rounded-lg p-3 w-fit items-center">
                      <CustomImage
                        src={item.image.src}
                        alt={"NoImage"}
                        className="w-14 h-14 bg-black rounded-full"
                      />
                      <div>
                        <p className="text-black-400 xs:text-nowrap">
                          {item.name}
                        </p>
                        <p className="text-400">{item.designation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </AnimatedWrapper>
    </div>
  );
}

export default Testimonial;
