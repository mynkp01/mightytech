"use client";

import { NoImage } from "@/assets";
import Image from "next/image";

interface CustomImageInterface {
  src: string;
  alt?: string;
  className?: string;
  height?: number;
  width?: number;
}

const CustomImage = ({
  src,
  alt = "image",
  className = "",
  height,
  width,
}: CustomImageInterface) => {
  if (!src) {
    return (
      <div
        className={`flex min-w-full flex-col items-center justify-center bg-gray-300 text-gray-500 ${className}`}
        style={{ width: width || "100%", height: height || "100%" }}
      >
        <Image
          src={NoImage.src}
          alt="No Image"
          height={1000}
          width={1000}
          loading="lazy"
          unoptimized
          className="h-fit w-fit !object-contain"
        />
      </div>
    );
  }

  return (
    <>
      <img
        src={src}
        height={height}
        width={width}
        alt={alt}
        className={className}
      />
    </>
  );
};

export default CustomImage;
