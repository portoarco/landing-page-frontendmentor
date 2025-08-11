import Link from "next/link";
import { motion } from "motion/react";

interface IServicesCardProps {
  title: string;
  description: string;
  cta: string;
  url: string;
  className?: string;
}

function ServicesCard({
  title,
  description,
  cta,
  url,
  className,
}: IServicesCardProps) {
  return (
    <div
      className={`flex justify-center align-middle items-center min-h-120 p-15 ${className}`}
    >
      <div className=" w-150 ">
        <p className="font-fraunces font-bold md:text-4xl text-2xl text-center md:text-start   ">
          {title}
        </p>
        <p className="mt-5 font-barlow text-gray-600 md:text-lg font-semibold text-center md:text-start">
          {description}
        </p>
        <motion.div className="mt-5 flex flex-col justify-between ">
          <Link href={url}>
            <p className="mt-5 text-xl font-fraunces font-bold text-center md:text-start">
              {cta}
            </p>
          </Link>
          <div className="w-34 rounded-full border-3 border-[#fad400ff] mx-auto md:mx-0"></div>
        </motion.div>
      </div>
    </div>
  );
}

export default ServicesCard;
