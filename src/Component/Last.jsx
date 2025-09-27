import React from "react";
import { motion } from "framer-motion";

const Last = () => {
  return (
    <div className="w-full min-h-screen bg-black text-[#E7D6CC] flex flex-col justify-between px-6 sm:px-10 py-8 relative">
      <div className="flex justify-between items-start">
        <div className="text-sm">
          <span className="inline-block">
            <div className="w-5 h-[2px] bg-[#E7D6CC] mb-1"></div>
            <div className="w-5 h-[2px] bg-[#E7D6CC] mb-1"></div>
            <div className="w-5 h-[2px] bg-[#E7D6CC]"></div>
          </span>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row justify-between items-center flex-1 gap-8 lg:gap-16 mt-10 lg:mt-0">
        
        <div className="max-w-lg lg:ml-10 text-center lg:text-left">
          <h1 className="text-[12vw] sm:text-[9vw] md:text-[6vw] leading-none font-semibold">
            Our <br /> Story
          </h1>
          <p className="mt-6 sm:mt-12 text-base sm:text-lg md:text-xl">
            The story behind Exo Ape is one of exploration, creativity and
            curiosity.
          </p>
        </div>
        <div className="w-full lg:w-[65%] h-[40vh] sm:h-[60vh] lg:h-[80%] rounded-lg overflow-hidden">
          <video
            className="w-full h-full object-cover"
            src="https://www.exoape.com/video/video-6.mp4"
            muted
            loop
            autoPlay
          ></video>
        </div>
      </div>
      <div className="w-full h-[2px] bg-[#E7D6CC] my-10"></div>
      <div className="w-full flex flex-col sm:flex-row justify-between sm:justify-evenly items-start gap-6 sm:gap-12 text-sm sm:text-base md:text-lg">
        <div className="space-y-1">
          <p>Willem II Singel 8</p>
          <p>6041 HS, Roermond</p>
          <p>The Netherlands</p>
          <p>hello@exoape.com</p>
        </div>
        <div className="space-y-1">
          <p>Work</p>
          <p>Studio</p>
          <p>News</p>
          <p>Contact</p>
        </div>
        <div className="space-y-1">
          <p>Behance</p>
          <p>Dribbble</p>
          <p>LinkedIn</p>
          <p>Instagram</p>
        </div>
      </div>
      <div className="text-xs sm:text-sm absolute bottom-5 right-6">
        <a href="#" className="underline decoration-[#E7D6CC]">
          Our Story
        </a>
      </div>
    </div>
  );
};

export default Last;
