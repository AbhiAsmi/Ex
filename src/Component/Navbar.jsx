import React, { useState } from "react";
import { motion } from "framer-motion";
import { MdMenu, MdClose } from "react-icons/md";
import { Power4 } from "gsap";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = ["Work", "Studio", "News", "Contact"];
  return (
    <div className="w-full fixed z-[9999]">
      <div className="w-full mx-auto flex justify-between items-center px-5 sm:px-10 md:px-16 mt-4 sm:mt-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ ease: Power4.easeInOut, duration: 0.7 }}
          className="flex items-center"
        >
          <h1 className="text-white font-bold text-xl sm:text-2xl md:text-3xl tracking-wide">
            EXO APE
          </h1>
        </motion.div>
        <div className="hidden sm:flex items-center space-x-8 text-lg">
          {navItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className="text-white hover:text-gray-300 transition"
            >
              {item}
            </a>
          ))}
        </div>
        <button
          className="sm:hidden text-white text-3xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <MdClose /> : <MdMenu />}
        </button>
      </div>
      {isOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ ease: "easeInOut", duration: 0.5 }}
          className="sm:hidden fixed top-0 right-0 h-screen w-2/3 bg-black flex flex-col items-start justify-center px-8 space-y-6"
        >
          {navItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className="text-white text-2xl font-medium hover:text-gray-300 transition"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </a>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default Navbar;
