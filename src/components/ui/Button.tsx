"use client";

import { ArrowIcon } from "@/assets";
import Link from "next/link";
import tailwind from "../../../tailwind.config";

interface ButtonProps {
  className?: string;
  onClick?: () => void;
  name: string;
  background?: string;
  text?: string;
  href?: string;
}

export default function Button({
  onClick,
  name,
  background = tailwind.theme.extend.colors?.["primary"]?.["500"],
  text = tailwind.theme.extend.colors?.["white"],
  className = "",
  href = "#",
}: ButtonProps) {
  const baseClasses =
    "group relative z-10 p-1.5 xs:p-2 rounded-full w-fit flex gap-3 items-center cursor-pointer";

  return (
    <div>
      <Link
        href={href}
        className={`${baseClasses}`}
        style={{ background }}
        onClick={onClick}
      >
        <span className={`pl-3 text-sm xs:text-lg`} style={{ color: text }}>
          {name}
        </span>
        <span
          className={`rounded-full relative w-6 xs:w-8 h-6 xs:h-8 shadow-[0_2px_5px_rgba(1,1,0,0.5)] ${className}`}
          style={{ background: text }}
        >
          <ArrowIcon
            className={`size-4 xs:size-5 arrow-out absolute left-1 xs:left-1.5 top-1 xs:top-1.5 inset-0 flex items-center justify-center`}
            style={{ color: background }}
          />
          <ArrowIcon
            className={`size-4 xs:size-5 arrow-in absolute left-1 xs:left-1.5 top-1 xs:top-1.5 inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100`}
            style={{ color: background }}
          />
        </span>
      </Link>
    </div>
  );
}
