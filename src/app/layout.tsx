import { poppinsSans } from "@/utils/cn";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import "./globals.css";

const Footer = dynamic(() => import("@/components/Footer"), {
  ssr: true,
});
const Header = dynamic(() => import("@/components/Header"), {
  ssr: true,
});

export const metadata: Metadata = {
  title: "Mighty Tech",
  description: "MightyTech company",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppinsSans.className} antialiased scroll-smooth`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
