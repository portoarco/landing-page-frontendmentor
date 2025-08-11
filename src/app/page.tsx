"use client";
import { ArrowDown } from "lucide-react";
import DesktopNavbar from "./components/DesktopNavbar";
import DesktopServices from "./components/DesktopServices";
import MobileNavbar from "./components/MobileNavbar";
import { motion } from "motion/react";
import Image from "next/image";
import MobileServices from "./components/MobileServices";
import Testimonials from "./components/TestimonialsCard";
import TestimonialsCard from "./components/TestimonialsCard";
import Gallery from "./components/Gallery";
import Link from "next/link";

export default function Home() {
  return (
    <section className="">
      <header>
        <div
          id="desktop-navbar"
          className="max-lg:hidden bg-[url(/assets/desktop/header.jpg)] h-190 bg-cover  bg-[50%_50%] relative"
        >
          <DesktopNavbar className="" />
          {/* Title Header Desktop */}
          <div
            id="title-header"
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex gap-y-20 flex-col  items-center"
          >
            <p className="text-4xl xl:text-6xl font-fraunces font-bold text-white tracking-widest ">
              WE ARE CREATIVES
            </p>
            <Image
              src="/assets/arrowdown.svg"
              alt="arrowdown"
              width={100}
              height={100}
              className="w-10 h-40"
            ></Image>
          </div>
        </div>
        <div
          id="mobile-navbar"
          className="bg-[url(/assets/mobile/header.jpg)] h-120 bg-cover bg-bottom lg:hidden md:bg-[50%_70%]"
        >
          {/* Title Header Mobile */}
          <div
            id="title-header"
            className="absolute top-[35%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex gap-y-20 flex-col  items-center"
          >
            <p className="text-4xl text-center font-fraunces font-bold text-white tracking-widest ">
              WE ARE CREATIVES
            </p>
            <Image
              src="/assets/arrowdown.svg"
              alt="arrowdown"
              width={100}
              height={100}
              className="w-8 h-25"
            ></Image>
          </div>
          <MobileNavbar className="" />
        </div>
      </header>

      {/* DesktopServices */}
      <div className="max-md:hidden">
        <DesktopServices></DesktopServices>
      </div>
      {/* MobileServices */}
      <div className="md:hidden">
        <MobileServices></MobileServices>
      </div>
      {/* Testimonials Card  */}
      <div className="">
        <TestimonialsCard></TestimonialsCard>
      </div>
      {/* Desktop Gallery */}
      <div className="mt-30">
        <Gallery></Gallery>
      </div>

      {/* Footer */}
      <footer className="bg-[#60d6ca] p-3">
        <p className="text-center font-barlow font-extrabold tracking-wide text-4xl my-15 md:my-20 text-[#327466]">
          Sunnyside
        </p>
        <div className="">
          <ul className="flex font-barlow  font-semibold gap-x-5 justify-around md:justify-center text-[#337164] cursor-pointer select-none text-lg">
            <li className="hover:text-white">About</li>
            <li className="hover:text-white">Services</li>
            <li className="hover:text-white">Project</li>
          </ul>
        </div>
        <div>
          <ul className="flex gap-x-8 my-10 md:my-15 justify-center">
            <li>
              <Link href="/">
                <Image
                  src="/assets/fbicon.svg"
                  width={100}
                  height={100}
                  alt="icon"
                  className="size-7"
                />
              </Link>
            </li>
            <li>
              <Link href="/">
                <Image
                  src="/assets/igicon.svg"
                  width={100}
                  height={100}
                  alt="icon"
                  className="size-7"
                />
              </Link>
            </li>
            <li>
              <Link href="/">
                <Image
                  src="/assets/pinticon.svg"
                  width={100}
                  height={100}
                  alt="icon"
                  className="size-7"
                />
              </Link>
            </li>
            <li>
              <Link href="/">
                <Image
                  src="/assets/twicon.svg"
                  width={100}
                  height={100}
                  alt="icon"
                  className="size-7"
                />
              </Link>
            </li>
          </ul>
        </div>
      </footer>
    </section>
  );
}
