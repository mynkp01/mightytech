// "use client";
// import { ArrowIcon } from "@/assets";
// import { PortfolioData } from "@/data/PortfolioData";
// import { motion } from "framer-motion";
// import dynamic from "next/dynamic";
// import { useEffect, useRef, useState } from "react";
// import "swiper/css";
// import "swiper/css/mousewheel";
// import { Navigation } from "swiper/modules";
// import { Swiper, SwiperSlide } from "swiper/react";
// import AnimatedWrapper from "./AnimatedWrapper";
// import { fadeInUp } from "./ui/Variants";
// const CustomImage = dynamic(() => import("@/components/ui/CustomImage"));
// const AnimatedButton = dynamic(() => import("@/components/ui/AnimatedButton"));

// function Portfolio() {
//   const swiperRef = useRef<any>(null);
//   const sectionRef = useRef<HTMLDivElement>(null);
//   const scrollWrapperRef = useRef<HTMLDivElement>(null);

//   const [isPinned, setIsPinned] = useState(false);

//   useEffect(() => {
//     const scrollWrapper = scrollWrapperRef.current;
//     if (!scrollWrapper) return;

//     const handleScroll = () => {
//       const sectionTop = scrollWrapper.offsetTop;
//       const sectionHeight = scrollWrapper.offsetHeight;
//       const scrollY = window.scrollY;
//       const windowHeight = window.innerHeight;

//       const startSticky = sectionTop;
//       const endSticky = sectionTop + sectionHeight - windowHeight;

//       if (scrollY >= startSticky && scrollY < endSticky) {
//         setIsPinned(true);
//       } else {
//         setIsPinned(false);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   useEffect(() => {
//     const handleWheel = (e: WheelEvent) => {
//       const swiper = swiperRef.current?.swiper;
//       if (!swiper || !isPinned) return;

//       const atStart = swiper.isBeginning;
//       const atEnd = swiper.isEnd;

//       if ((e.deltaY > 0 && !atEnd) || (e.deltaY < 0 && !atStart)) {
//         e.preventDefault();
//         e.deltaY > 0 ? swiper.slideNext(500) : swiper.slidePrev(500);
//       }
//     };

//     window.addEventListener("wheel", handleWheel, { passive: false });
//     return () => window.removeEventListener("wheel", handleWheel);
//   }, [isPinned]);

//   return (
//     <AnimatedWrapper variant={fadeInUp(0.3)}>
//       <div ref={scrollWrapperRef} className={`relative h-[130vh]`}>
//         {/* Pinned Section */}
//         <motion.div
//           ref={sectionRef}
//           className={`${
//             isPinned ? "sticky top-0" : "relative"
//           } z-10 bg-black overflow-hidden min-h-screen`}
//           initial={{ opacity: 0, y: 60 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, ease: "easeInOut" }}
//         >
//           <div className="flex flex-col justify-center h-full px-6 py-14">
//             <div className="space-y-5 sm:space-y-10 container mx-auto">
//               <AnimatedButton name="Our Portfolio" color="bg-white" />
//               <h2 className="heading-white">What We’ve Created</h2>
//               <div className="space-y-1">
//                 <p className="body-text-white-normal">
//                   A curated collection of our most impactful design projects.
//                 </p>
//                 <p className="body-text-white-normal">
//                   Each piece reflects our commitment to usability, aesthetics,
//                   and thoughtful user experiences.
//                 </p>
//               </div>
//             </div>

//             <motion.div className="mt-10">
//               <Swiper
//                 ref={swiperRef}
//                 spaceBetween={25}
//                 direction="horizontal"
//                 speed={500}
//                 breakpoints={{
//                   0: { slidesPerView: 1.2 },
//                   700: { slidesPerView: 2.1 },
//                   1024: { slidesPerView: 3.1 },
//                   1280: { slidesPerView: 4 },
//                 }}
//                 modules={[Navigation]}
//               >
//                 {PortfolioData.map((item, index) => (
//                   <SwiperSlide key={index}>
//                     <motion.div className="group space-y-5">
//                       <div className="relative rounded-xl overflow-hidden">
//                         <CustomImage
//                           src={item.image.src}
//                           alt={item.title}
//                           className="w-full h-full object-cover rounded-xl"
//                         />
//                         <div className="absolute top-5 right-5">
//                           <p className="bg-white rounded-full w-6 xs:w-8 h-6 xs:h-8 shadow relative overflow-hidden">
//                             <ArrowIcon className="size-4 xs:size-5 text-black arrow-out absolute left-1 top-1 xs:left-1.5 xs:top-1.5" />
//                             <ArrowIcon className="size-4 xs:size-5 text-black arrow-in absolute left-1 top-1 xs:left-1.5 xs:top-1.5 opacity-0 group-hover:opacity-100" />
//                           </p>
//                         </div>
//                         <div className="flex gap-2 absolute bottom-4 left-3">
//                           {item.tag.map((tag, i) => (
//                             <p
//                               key={i}
//                               className="btn-text-white bg-black/40 px-4 py-1 rounded-full"
//                             >
//                               {tag}
//                             </p>
//                           ))}
//                         </div>
//                       </div>
//                       <h4 className="sub-heading-white">{item.title}</h4>
//                     </motion.div>
//                   </SwiperSlide>
//                 ))}
//               </Swiper>
//             </motion.div>
//           </div>
//         </motion.div>
//       </div>
//     </AnimatedWrapper>
//   );
// }

// export default Portfolio;

"use client";
import { ArrowIcon } from "@/assets";
import { PortfolioListData } from "@/data/PortfolioData";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef } from "react";
import AnimatedWrapper from "./ui/AnimatedWrapper";
import { fadeInUp } from "./ui/Variants";

const CustomImage = dynamic(() => import("@/components/ui/CustomImage"), {
  ssr: true,
});
const AnimatedButton = dynamic(() => import("@/components/ui/AnimatedButton"), {
  ssr: true,
});

function Portfolio() {
  const stickyRef = useRef(null);

  // Scroll progress of the entire section
  const { scrollYProgress } = useScroll({
    target: stickyRef,
    offset: ["start start", "end end"],
  });

  // Translate X based on scroll progress
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${PortfolioListData.length * (45 / PortfolioListData.length)}%`]
  );

  return (
    <AnimatedWrapper variant={fadeInUp(0.3)}>
      <div className="relative h-[300vh]" ref={stickyRef}>
        {/* Sticky full screen section */}
        <div className="sticky top-0 h-screen bg-black flex flex-col justify-center px-6 py-8">
          {/* Content */}
          <div className="space-y-5 sm:space-y-10 container mx-auto">
            <AnimatedButton name="Our Portfolio" color="bg-white" />
            <h2 className="heading-white">What We’ve Created</h2>
            <div className="space-y-1">
              <p className="body-text-white-normal">
                A curated collection of our most impactful design projects.
              </p>
              <p className="body-text-white-normal">
                Each piece reflects our commitment to usability, aesthetics, and
                thoughtful user experiences.
              </p>
            </div>
          </div>

          {/* Scrollable Portfolio Cards */}
          <div className="overflow-hidden mt-10">
            <motion.div
              style={{ translateX: x, transition: "linear" }}
              className="flex gap-6"
            >
              {PortfolioListData.map((item, index) => (
                <div
                  key={index}
                  className="w-[90%] sm:w-[50%] lg:w-[35%] xl:w-[23%] max-w-[100%] bg-black space-y-5 flex-shrink-0"
                >
                  <div className="group relative rounded-xl overflow-hidden">
                    <CustomImage
                      src={item.image1?.src}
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
                      {item.tag.map((tag, i) => (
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
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </AnimatedWrapper>
  );
}

export default Portfolio;
