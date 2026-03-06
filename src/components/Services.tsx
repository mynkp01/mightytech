// "use client";
// import { ArrowIcon } from "@/assets";
// import { ServicesData } from "@/data/CommanData";
// import dynamic from "next/dynamic";
// import Link from "next/link";
// import "swiper/css";
// import "swiper/css/mousewheel";
// import { Swiper, SwiperSlide } from "swiper/react";
// import AnimatedWrapper from "./AnimatedWrapper";
// import { fadeInUp } from "./ui/Variants";

// const AnimatedButton = dynamic(() => import("@/components/ui/AnimatedButton"));

// function Services() {
//   return (
//     <AnimatedWrapper variant={fadeInUp(0.3)}>
//       <div className="space-y-10">
//         <div className="space-y-5 sm:space-y-10 px-6 container mx-auto">
//           <AnimatedButton name="Yours Could Be Next!" />
//           {/* Heading */}
//           <h2 className="heading-dark">Industries We’ve Helped Transform</h2>
//           <p className="text-500">
//             From{" "}
//             <span className="text-primary-500">
//               Pharma to FinTech, MSMEs to Retail
//             </span>{" "}
//             - we’ve made a real difference across industries
//           </p>
//         </div>
//         {/* Swiper */}
//         <div
//           onWheel={(e) => {
//             const container = e.currentTarget.querySelector(".swiper")!;
//             if (e.deltaY !== 0) {
//               e.preventDefault();
//               container.scrollLeft += e.deltaY;
//             }
//           }}
//         >
//           <Swiper
//             spaceBetween={25}
//             direction="horizontal"
//             breakpoints={{
//               0: {
//                 slidesPerView: 1.2,
//               },
//               700: {
//                 slidesPerView: 2.1,
//               },
//               1024: {
//                 slidesPerView: 2.5,
//               },
//               1280: {
//                 slidesPerView: 3.5,
//               },
//             }}
//             className="mySwiper"
//           >
//             {ServicesData.map((item, index) => (
//               <SwiperSlide key={index}>
//                 <div className="bg-black p-4 sm:p-6 md:p-8 space-y-8 rounded-xl">
//                   <div className="space-y-5">
//                     <p className="text-white">{<item.icon />}</p>
//                     <h4 className="sub-heading-white">{item?.title}</h4>
//                     <p className="body-text-white-normal">
//                       {item?.description}
//                     </p>
//                   </div>
//                   <div>
//                     <Link
//                       href={item?.href}
//                       className="text-400-white flex gap-2 items-center"
//                     >
//                       {item?.link}
//                       <span>
//                         <ArrowIcon className="text-white size-5" />
//                       </span>
//                     </Link>
//                   </div>
//                 </div>
//               </SwiperSlide>
//             ))}
//           </Swiper>
//         </div>
//       </div>
//     </AnimatedWrapper>
//   );
// }

// export default Services;

"use client";
import { ArrowIcon } from "@/assets";
import { ServicesData } from "@/data/CommanData";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const AnimatedButton = dynamic(() => import("@/components/ui/AnimatedButton"), {
  ssr: true,
});

function Services() {
  const stickyRef = useRef(null);
  const scrollTrackRef = useRef(null);
  const [scrollWidth, setScrollWidth] = useState(0);

  // Scroll progress of the entire section
  const { scrollYProgress } = useScroll({
    target: stickyRef,
    offset: ["start start", "end end"],
  });

  // Calculate dynamic scroll width on resize
  useEffect(() => {
    const updateScrollWidth = () => {
      if (!scrollTrackRef.current || !stickyRef.current) return;

      const track = scrollTrackRef.current;
      const containerWidth = stickyRef.current.clientWidth;
      const totalWidth = track.scrollWidth;

      setScrollWidth(totalWidth - containerWidth);
    };

    updateScrollWidth();
    window.addEventListener("resize", updateScrollWidth);
    return () => window.removeEventListener("resize", updateScrollWidth);
  }, []);

  // Translate X based on scroll progress
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${(ServicesData.length + 1) * (158 / ServicesData.length)}%`]
  );

  return (
    <section className="relative h-[200vh]" ref={stickyRef}>
      {/* Sticky full-screen scroll area */}
      <div className="sticky top-0 h-screen flex flex-col justify-center bg-white space-y-6 md:space-y-10">
        <div className="px-6 container mx-auto space-y-6">
          <AnimatedButton name="Industries We Serve: Expertise Across Diverse Sectors" />
          <h2 className="heading-dark">
            Real-World Impact Across Leading Industries
          </h2>
          <p className="text-500">
            Our deep technological expertise is complemented by a broad
            understanding of diverse industry landscapes, enabling us to deliver
            tailored, impactful solutions.
          </p>
          <p className="text-500">
            Mighty Tech proudly partners with innovative companies across a
            spectrum of industries. Our cross-sector experience allows us to
            bring fresh perspectives and proven strategies to your unique
            challenges, ensuring your digital solutions are not just
            cutting-edge, but also perfectly aligned with industry-specific
            demands and opportunities.
          </p>
        </div>

        {/* Horizontal scrolling cards */}
        <div className="overflow-hidden">
          <motion.div style={{ x }} className="flex gap-6 px-6">
            {ServicesData.map((item, index) => (
              <div
                key={index}
                className="w-[95%] sm:w-[60%] lg:w-[40%] xl:w-[30%] max-w-[100%] bg-black p-6 sm:p-8 space-y-6 rounded-xl flex-shrink-0"
              >
                <div className="space-y-5">
                  <p className="text-white">{<item.icon />}</p>
                  <h4 className="sub-heading-white">{item?.title}</h4>
                  <p className="body-text-white-normal">{item?.description}</p>
                </div>
                <div>
                  <Link
                    href={item?.href}
                    className="text-400-white flex gap-2 items-center"
                  >
                    {item?.link}
                    <ArrowIcon className="text-white size-5" />
                  </Link>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Services;
