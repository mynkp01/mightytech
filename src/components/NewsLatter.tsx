"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Button from "./ui/Button";
import { zoomIn } from "./ui/Variants";

const AnimatedWrapper = dynamic(
  () => import("@/components/ui/AnimatedWrapper"),
  {
    ssr: true,
  }
);

interface NewsLatterProps {
  title: string;
  title1?: string;
  description: string;
  buttoname1: string;
  buttoname2?: string;
  mail1?: string;
  mail2?: string;
  list?: {
    header?: string;
    item?: string[];
    footer?: string;
  };
}

function NewsLatter({
  title,
  title1 = "",
  description,
  buttoname1,
  buttoname2 = "",
  mail1 = "",
  mail2 = "",
  list = { header: "", item: [], footer: "" },
}: NewsLatterProps) {
  return (
    <AnimatedWrapper variant={zoomIn(0.2)}>
      <div className="relative overflow-hidden">
        <div className="bg-black p-6 sm:p-12 lg:p-16 rounded-xl space-y-6 md:space-y-10">
          <div>
            <h2 className="heading-white">{title}</h2>
            {title1 && <h2 className="heading-white">{title1}</h2>}
          </div>
          <div className="space-y-4">
            <p className="body-text-white-normal md:w-5/6">{description}</p>
            <p className="body-text-white-normal">{list.header}</p>
            {/* Display List  */}
            {list?.item?.length > 0 && (
              <ul className="grid md:grid-cols-2 gap-4 list-disc body-text-white-normal pl-5">
                {list?.item?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            )}
            <p className="body-text-white-normal md:w-5/6">{list?.footer}</p>
            {/* Display Mail  */}
            {mail1 && mail2 && (
              <div className="xs:flex grid items-center gap-y-2 gap-x-4">
                <Link href={""} className="body-text-white-normal">
                  {mail1}
                </Link>
                <div className="h-5 border rounded-full border-white/50 xs:block hidden" />
                <Link href={""} className="body-text-white-normal">
                  {mail2}
                </Link>
              </div>
            )}
          </div>
          <div className="md:flex grid gap-3">
            <Button name={buttoname1} />
            {buttoname2 && (
              <Button name={buttoname2} background="white" text="black" />
            )}
          </div>
        </div>
        <div className="absolute -bottom-[15%] -right-[40%] sm:-bottom-[60%] sm:-right-[50%] md:-top-0  md:-right-[45%] w-full">
          <DotLottieReact src="/animations/animation.lottie" loop autoplay />
        </div>
      </div>
    </AnimatedWrapper>
  );
}

export default NewsLatter;
