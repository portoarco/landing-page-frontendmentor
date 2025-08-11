import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface IMobileNavbarProps {
  className?: string;
}
function MobileNavbar({ className = "" }: IMobileNavbarProps) {
  const [isOpen, setIsOpen] = useState(true);

  const toggleDropDown = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <nav className={`flex justify-between p-5 items-center  ${className}`}>
      <p className="text-2xl font-fraunces font-bold text-white">sunnyside</p>

      {/* button menu */}
      <button onClick={toggleDropDown}>
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.div
              key="menu"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Menu className="text-white" />
            </motion.div>
          ) : (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <X className="text-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* dropdown menu */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            className="absolute top-1/4 md:top-1/5 left-1/2 md:left-155  -translate-x-1/2 -translate-y-1/2 bg-white h-50 w-65 rounded-lg shadow-xl flex align-middle items-center justify-center "
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
          >
            <ul className="flex flex-col text-center gap-y-4 font-barlow font-bold text-gray-400 ">
              <li>About</li>
              <li>Service</li>
              <li>Projects</li>
              <motion.li
                className="select-none bg-[#ffe659] px-7 py-3 rounded-full bg-red text-black font-fraunces font-bold hover:font-semibold transform transition-colors duration-200 cursor-pointer ease-in-out"
                whileTap={{ scale: 0.8, rotate: 3 }}
                whileHover={{
                  backgroundColor: "#fad400ff ",
                  color: "black",
                  fontWeight: 600,
                }}
              >
                Contact
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default MobileNavbar;
