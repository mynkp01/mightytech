import { ClassValue, clsx } from "clsx";
import { Poppins } from "next/font/google";
import localFont from "next/font/local";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const poppinsSans = Poppins({
  variable: "--font-Poppins-sans",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  fallback: ["sans-serif"],
});

export const reey = localFont({
  src: "../fonts/RusticRoadway.otf",
  variable: "--font-Reey",
});
