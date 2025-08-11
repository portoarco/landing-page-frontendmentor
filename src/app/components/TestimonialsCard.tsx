// contoh dengan arrow function

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { m } from "motion/react";

// interface ITestimonial {
//   profilePic: string;
//   testi: string;
//   name: string;
//   job: string;
//   className?: string;
// }

const customerTesti = [
  {
    id: 1,
    testi:
      "We put our trust in Sunnyside and they delivered, making sure our needs were met and deadlines were always hit",
    profilePic: "/assets/cust1.jpg",
    name: "Emily R",
    job: "Marketing Director",
  },
  {
    id: 2,
    testi:
      "We put our trust in Sunnyside and they delivered, making sure our needs were met and deadlines were always hit",
    profilePic: "/assets/cust2.jpg",
    name: "Emily R",
    job: "Marketing Director",
  },
  {
    id: 3,
    testi:
      "We put our trust in Sunnyside and they delivered, making sure our needs were met and deadlines were always hit",
    profilePic: "/assets/cust3.jpg",
    name: "Emily R",
    job: "Marketing Director",
  },
];

export default function TestimonialsCard() {
  return (
    <section className="mt-5 px-5">
      <p className="text-center font-fraunces my-7 font-bold text-md md:text-2xl md:mt-30 md:mb-20 text-[#5a636cff]  tracking-widest">
        CLIENT TESTIMONIALS
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-y-10 md:gap-x-10  ">
        {customerTesti.map((te) => (
          <div key={te.id} className="flex flex-col items-center">
            <div className="my-7">
              <Avatar className="size-15">
                <AvatarImage src={te.profilePic}></AvatarImage>
                <AvatarFallback>ID</AvatarFallback>
              </Avatar>
            </div>
            <div className="mb-8 font-barlow font-semibold text-center text-[#5a636cff]">
              {te.testi}
            </div>
            <div className="mb-1 text-xl font-fraunces font-bold">
              {te.name}
            </div>
            <div className="text-[#818498ff]">{te.job}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
