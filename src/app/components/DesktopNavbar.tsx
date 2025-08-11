"use client";
import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
interface DekstopNavbarProps {
  className?: string;
}

const navbarMenu = [
  {
    id: 1,
    name: "About",
    url: "https://google.com",
  },
  {
    id: 2,
    name: "Services",
    url: "https://google.com",
  },
  {
    id: 3,
    name: "Project",
    url: "https://google.com",
  },
];

function DesktopNavbar({ className = "" }: DekstopNavbarProps) {
  const [isClicked, setIsClicked] = useState(false);
  return (
    <nav
      className={`flex justify-between p-8 items-center  ${className} select-none`}
    >
      <p className="text-3xl text-white font-fraunces font-bold">
        <Link href="/">sunnyside</Link>
      </p>
      <div className="">
        <ul className="flex items-center justify-between  gap-x-10 font-barlow font-medium text-white text-xl ">
          {navbarMenu.map((m) => (
            <li
              key={m.id}
              className="hover:underline-offset-8 hover:underline cursor-pointer"
            >
              <Link href={m.url}>{m.name}</Link>
            </li>
          ))}
          <motion.li
            className="select-none bg-white px-7 py-3 rounded-full bg-red text-black font-barlow font-bold hover:font-semibold transform transition-colors duration-200 cursor-pointer ease-in-out"
            whileTap={{ scale: 0.8, rotate: 3 }}
            whileHover={{
              backgroundColor: "rgba(255,255,255,0.3)",
              color: "white",
              fontWeight: 600,
            }}
          >
            Contact
          </motion.li>
        </ul>
      </div>
    </nav>
  );
}

export default DesktopNavbar;
