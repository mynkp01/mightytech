"use client";
import { ArrowIcon } from "@/assets";
import { PortfolioListData } from "@/data/PortfolioData";
import { ROUTES } from "@/utils/Constant";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AnimatedWrapper from "./ui/AnimatedWrapper";
import { fadeInUp } from "./ui/Variants";

const CustomImage = dynamic(() => import("@/components/ui/CustomImage"), {
  ssr: true,
});

{
  /* 4 item default load */
}

const ITEMSPERLOAD = 4;

function PortfolioList() {
  {
    /* load more */
  }
  const [visibleCount, setVisibleCount] = useState(ITEMSPERLOAD);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + ITEMSPERLOAD);
  };

  const navigate = useRouter();

  const hasMoreItems = visibleCount < PortfolioListData.length;

  return (
    <div className="space-y-10">
      <div className="grid md:grid-cols-2 gap-4">
        {PortfolioListData?.slice(0, visibleCount).map((item, index) => (
          <AnimatedWrapper key={index} variant={fadeInUp(0.3)}>
            <Link
              href={`${ROUTES.pages.portfolio}/${item.href}`}
              key={index}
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
              <h4 className="sub-heading-dark">{item.title}</h4>
            </Link>
          </AnimatedWrapper>
        ))}
      </div>
      {/* load more button */}
      {hasMoreItems && (
        <div className="text-center">
          <button
            onClick={handleLoadMore}
            className="px-4 xs:px-6 py-2 text-sm xs:text-lg text-white hover:bg-black rounded-full bg-primary-500 transition"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}

export default PortfolioList;
