"use client";
import { Phone } from "@/assets";
import { countryCodes } from "@/data/CommanData";
import { motion } from "framer-motion";
import { useState } from "react";
import AnimatedWrapper from "./ui/AnimatedWrapper";
import Button from "./ui/Button";
import CustomImage from "./ui/CustomImage";
import { fadeInUp } from "./ui/Variants";

function CollaborateForm() {
  const [countryCode, setCountryCode] = useState("+91");
  const [selectedCountry, setSelectedCountry] = useState("India");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handlePhoneInput = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 10) {
      setPhoneNumber(value);
    }
  };

  return (
    <AnimatedWrapper variant={fadeInUp(0.3)}>
      <div className="grid lg:grid-cols-2 lg:gap-4 gap-y-10">
        <div className="space-y-5">
          <h4 className="sub-heading-dark">
            Contact Our Top Website Development Company
          </h4>
          <p className="text-500">
            Make every decision count with our Data and AI services. Turn raw
            data into strategic insights and let AI be your growth catalyst.
            Let’s build intelligent solutions.
          </p>
          <CustomImage
            src={Phone.src}
            alt={""}
            className="xs:w-[500px] w-fit h-fit object-cover rounded-xl"
          />
        </div>
        <div className="space-y-8">
          <h2 className="sub-heading-dark">
            Collaborate with{" "}
            <span className="relative inline-block">
              <motion.span className="absolute inset-0 curved-edge" />
              <span className="relative z-10 text-white font-medium">
                Mighty tech
              </span>
            </span>
          </h2>
          <form action="" className="grid sm:grid-cols-2 gap-4">
            <div>
              <input
                type="text"
                id="default-search"
                className="block w-full h-11 px-3 py-2.5 bg-black/5 text-base font-normal shadow-xs text-black rounded-lg placeholder-black/65 focus:outline-none"
                placeholder="First Name"
                required
              />
            </div>
            <div>
              <input
                type="text"
                id="default-search"
                className="block w-full h-11 px-3 py-2.5 bg-black/5 text-base font-normal shadow-xs text-black rounded-lg placeholder-black/65 focus:outline-none"
                placeholder="Last Name"
                required
              />
            </div>
            <div>
              <input
                type="text"
                id="default-search"
                className="block w-full h-11 px-3 py-2.5 bg-black/5 text-base font-normal shadow-xs text-black rounded-lg placeholder-black/65 focus:outline-none"
                placeholder="Email Address"
                required
              />
            </div>
            <div className="relative">
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="appearance-none block w-full h-11 px-3 py-2.5 bg-black/5 text-base font-normal shadow-xs text-black rounded-lg placeholder-black/65 focus:outline-none"
              >
                {countryCodes.map((country, index) => (
                  <option
                    key={index}
                    value={country?.name}
                    className="h-[100px] overflow-y-scroll"
                  >
                    {country?.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                <svg
                  className="h-4 w-4 text-black/50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
            <div className="sm:col-span-2">
              <div className="flex items-center w-full h-11 px-3 py-2.5 bg-black/5 text-base font-normal shadow-xs text-black rounded-lg placeholder-black/65 focus:outline-none">
                {/* Country Code Selector */}
                <div className="flex items-center space-x-1 pr-3 border-r border-black/50">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="bg-transparent text-black/65 text-base focus:outline-none"
                  >
                    {countryCodes.map((country, index) => (
                      <option
                        key={index}
                        value={country?.code}
                        className="h-[100px] overflow-y-scroll"
                      >
                        {country?.code}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={phoneNumber}
                  onChange={handlePhoneInput}
                  placeholder="Phone Number"
                  className="bg-transparent w-full pl-3 text-base text-black placeholder-black/65 focus:outline-none"
                />
              </div>
            </div>
            <div className="sm:col-span-2">
              <textarea
                className="block w-full h-40 px-3 py-2.5 bg-black/5 text-base font-normal shadow-xs text-black rounded-lg placeholder-black/65 focus:outline-none resize-none"
                placeholder="About your project"
              ></textarea>
            </div>
          </form>
          <Button name="Inquiry Now" />
        </div>
      </div>
    </AnimatedWrapper>
  );
}

export default CollaborateForm;
