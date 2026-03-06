"use client";

import { MightyTech } from "@/assets";
import { Header_Menu } from "@/utils/Constant";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Button from "./ui/Button";

// const navItems = [
//   { name: "Services", href: "" },
//   { name: "Industry", href: "" },
//   { name: "Portfolio", href: "" },
//   { name: "Hire Us", href: "" },
//   { name: "Company", href: "" },
// ];

const navVariants = {
  open: {
    transition: { staggerChildren: 0.07, delayChildren: 0.2 },
  },
  closed: {
    transition: { staggerChildren: 0.05, staggerDirection: -1 },
  },
};

const itemVariants = {
  open: {
    y: 0,
    opacity: 1,
    transition: {
      y: { stiffness: 1000, velocity: -100 },
    },
  },
  closed: {
    y: 50,
    opacity: 0,
    transition: {
      y: { stiffness: 1000 },
    },
  },
};

const MenuItem = () => {
  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.ul
        className="px-4 py-4 flex flex-col top-16 gap-3 m-0 w-full absolute left-0 z-50 border-t"
        variants={navVariants}
      >
        {Header_Menu.map((item, index) => (
          <Link
            key={index}
            href={item?.path}
            className="text-gray-700 hover:text-gray-900"
          >
            {item?.label}
          </Link>
        ))}
      </motion.ul>
    </motion.div>
  );
};

const sidebarVariants = {
  open: (height = 1000) => ({
    clipPath: `circle(${height * 2 + 200}px at 100% 40px)`,
    transition: {
      type: "spring",
      stiffness: 20,
      restDelta: 2,
    },
  }),
  closed: {
    clipPath: "circle(0px at 100% 0px)",
    transition: {
      delay: 0.2,
      type: "spring",
      stiffness: 400,
      damping: 40,
    },
  },
};

// interface PathProps {
//   d?: string;
//   variants: Variants;
//   transition?: { duration: number };
// }

// const Path = (props: PathProps) => (
//   <motion.path
//     fill="transparent"
//     strokeWidth="3"
//     stroke="hsl(0, 0%, 18%)"
//     strokeLinecap="round"
//     {...props}
//   />
// );

const spring = {
  type: "spring",
  damping: 20,
  stiffness: 300,
};

const item: React.CSSProperties = {
  width: 14,
  height: 14,
  borderRadius: "3px",
};

const MenuToggle = ({ toggle }: { toggle: () => void }) => {
  const initialOrder = ["#161616", "#161615", "#161614", "#161613"];
  const [order, setOrder] = useState(initialOrder);

  useEffect(() => {
    const timeout = setTimeout(() => setOrder(shuffle(order)), 1000);
    return () => clearTimeout(timeout);
  }, [order]);

  return (
    <button className="relative z-50" onClick={toggle}>
      {/* <svg width="23" height="23" viewBox="0 0 23 23">
//       <Path
//         variants={{
//           closed: { d: "M 2 2.5 L 20 2.5" },
//           open: { d: "M 3 16.5 L 17 2.5" },
//         }}
//       />
//       <Path
//         d="M 2 9.423 L 20 9.423"
//         variants={{
//           closed: { opacity: 1 },
//           open: { opacity: 0 },
//         }}
//         transition={{ duration: 0.1 }}
//       />
//       <Path
//         variants={{
//           closed: { d: "M 2 16.346 L 20 16.346" },
//           open: { d: "M 3 2.5 L 17 16.346" },
//         }}
//       />
//     </svg> */}
      <ul className="p-0 m-0 relative flex flex-row flex-wrap gap-0.5 w-[30px]">
        {order.map((backgroundColor) => (
          <motion.li
            key={backgroundColor}
            layout
            transition={spring}
            style={{ ...item, backgroundColor }}
          />
        ))}
      </ul>
    </button>
  );
};

function shuffle([...array]: string[]) {
  return array.sort(() => Math.random() - 0.5);
}

const useDimensions = (ref: React.RefObject<HTMLDivElement | null>) => {
  const dimensions = useRef({ width: 0, height: 0 });

  useEffect(() => {
    if (ref.current) {
      dimensions.current.width = ref.current.offsetWidth;
      dimensions.current.height = ref.current.offsetHeight;
    }
  }, [ref]);

  return dimensions.current;
};

export default function Header() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { height } = useDimensions(containerRef);

  const [isOpen, setIsOpen] = useState(false);

  const isActive = true;

  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    // <div className="bg-gradient-to-r from-rosePink-50 to-white">
    <div
      className={
        isHome ? "bg-gradient-to-r from-rosePink-50 to-white" : "bg-white"
      }
    >
      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
      >
        <nav className="container mx-auto px-4 py-6 sm:py-8 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/">
              <span>
                <MightyTech />
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex gap-8">
            {Header_Menu.map((item, index) => (
              <Link
                key={index}
                href={item?.path}
                className={`${
                  isActive ? "text-500" : "text-black"
                } hover:text-black`}
              >
                {item?.label}
              </Link>
            ))}
          </div>

          {/* Contact Button (Desktop) */}
          <div className="hidden lg:block">
            <Button name="Contact Us" />
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <motion.nav
              initial={false}
              animate={isOpen ? "open" : "closed"}
              custom={height}
              ref={containerRef}
            >
              <motion.div
                className="bg-white absolute top-0 right-0 bottom-0 z-50 w-[300px] shadow-[0_2px_5px_rgba(1,1,1,0.1)]"
                variants={sidebarVariants}
              >
                <MenuItem />
              </motion.div>
              <MenuToggle toggle={() => setIsOpen(!isOpen)} />
            </motion.nav>
          </div>
        </nav>
      </motion.header>
    </div>
  );
}
