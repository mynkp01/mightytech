"use client";
import { LinkedIn, MightyTechWhite } from "@/assets";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const Services = [
  { name: "Web Development", href: "#" },
  { name: "Application Development", href: "#" },
  { name: "UI/UX Design", href: "#" },
  { name: "Data Science", href: "#" },
  { name: "Performance Marketing", href: "#" },
];
const Industries = [
  { name: "Healthcare", href: "#" },
  { name: "Finance", href: "#" },
  { name: "Retail", href: "#" },
  { name: "Education", href: "#" },
  { name: "Technology", href: "#" },
];

function Footer() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="bg-black text-white relative overflow-hidden">
      <div className="container mx-auto px-4 py-6 sm:py-10">
        <div className="grid xs:grid-cols-2 lg:grid-cols-5 gap-4 pb-6 sm:pb-10 lg:pb-14 z-40 relative">
          <div className="lg:col-span-2 space-y-8">
            <div className="w-full">
              <MightyTechWhite className="md:w-fit xs:w-full" />
            </div>
            <p className="text-white-400 lg:w-3/4">
              At Mighty Tech, we craft innovative, user-centric At Mighty Tech,
              we craft innovative.
            </p>
            <div className="flex flex-col gap-6">
              <p className="text-600">Social Links</p>
              <Link href="#">
                <LinkedIn />
              </Link>
            </div>
          </div>
          <div className="col-span-1 space-y-6 mt-6">
            <p className="text-600">Services</p>
            <ul>
              {Services.map((item, index) => (
                <li
                  key={index}
                  className="cursor-pointer text-white-400 group relative px-2 py-2.5 transition duration-200 hover:translate-x-1"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <Link href={item?.href}>{item?.name}</Link>

                  {hoveredIndex === index && (
                    <motion.span
                      className="absolute inset-y-0 left-0 my-auto h-[40%] w-[3px] bg-white/50 rounded-full"
                      layoutId="hoverBackground"
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    />
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-1 space-y-6 mt-6">
            <p className="text-600">Industries</p>
            <ul>
              {Industries.map((item, index) => (
                <li
                  key={index}
                  className="cursor-pointer text-white-400 group relative px-2 py-2.5 transition duration-200 hover:translate-x-1"
                  onMouseEnter={() => setHoveredIndex(index + Services.length)} // prevent layoutId clash
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <Link href={item?.href}>{item?.name}</Link>

                  {hoveredIndex === index + Services.length && (
                    <motion.span
                      className="absolute inset-y-0 left-0 my-auto h-[40%] w-[3px] bg-white/50 rounded-full"
                      layoutId="hoverBackground"
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    />
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-1 space-y-6 mt-6">
            <p className="text-600">Contact Us</p>
            <ul>
              {[
                {
                  label: (
                    <Link href="mailto:hello@team.mightytech.io">
                      hello@team.mightytech.io
                    </Link>
                  ),
                },
                {
                  label: (
                    <p className="font-semibold text-white-400">
                      India:{" "}
                      <Link
                        className="transition duration-300 font-normal"
                        href="tel:+919913011166"
                      >
                        +91 99130 11166
                      </Link>
                    </p>
                  ),
                },
                {
                  label: (
                    <p className="font-semibold text-white-400">
                      USA:{" "}
                      <Link
                        className="transition duration-300 font-normal"
                        href="tel:+16505472960"
                      >
                        +1 (650) 547 2960
                      </Link>
                    </p>
                  ),
                },
                {
                  label: <Link href="#">Download Our Brochures</Link>,
                },
              ].map((item, index) => {
                const globalIndex = index + Services.length + Industries.length; // Prevent collision

                return (
                  <li
                    key={index}
                    className="cursor-pointer text-white-400 group relative px-2 py-2.5 transition duration-300 hover:translate-x-1 text-muted-foreground"
                    onMouseEnter={() => setHoveredIndex(globalIndex)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    {item.label}
                    {hoveredIndex === globalIndex && (
                      <motion.span
                        layoutId="hoverBackground"
                        className="absolute inset-y-0 left-0 my-auto h-[40%] w-[3px] bg-white/50 rounded-full"
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/30 pt-8 text-center z-40 relative">
          <p>Copyright © 2024 MightyTech. All Rights Reserved</p>
        </div>
      </div>
      <div className="absolute -bottom-[45%] md:-bottom-[20%] lg:-bottom-[40%] xl:-top-0 -right-[45%] w-full h-full sm:h-fit">
        <DotLottieReact src="/animations/animation.lottie" loop autoplay />
      </div>
    </div>
  );
}

export default Footer;
