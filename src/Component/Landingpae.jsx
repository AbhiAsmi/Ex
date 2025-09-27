import React from "react";
import { motion } from "framer-motion";
import { Power4 } from "gsap";

const Landingpage = () => {
  const lines = [
    "Global Digital Design Studio Partnering With",
    "Brands and businesses that create exceptional",
    "Experiences where people work, live and unwind together",
  ];

  return (
    <div className="w-full min-h-screen relative">
      <div className="w-full h-full bg-black overflow-hidden">
        <img
          data-scroll
          data-scroll-speed="-1"
          className="w-full h-full object-cover"
          src="https://a.storyblok.com/f/133769/1920x2716/5c24d6b467/exo-ape-hero-1.jpg/m/1920x2716/filters:quality(90)"
          alt="Background"
        />
      </div>
      <div className="absolute inset-0 px-5 sm:px-10 md:px-20 lg:px-32">
        <div className="text-white mt-[50%] sm:mt-[25%] mb-8">
          {lines.map((elem, index) => (
            <p
              key={index}
              className="text-white masker text-[5vw] sm:text-[3vw] md:text-[2vw] overflow-hidden leading-tight mb-2"
            >
              <motion.span
                initial={{ rotate: 90, y: "100%", opacity: 0 }}
                animate={{ rotate: 0, y: 0, opacity: 1 }}
                transition={{ ease: Power4.easeInOut, duration: 1, delay: index * 0.3 }}
                className="inline-block origin-left"
              >
                {elem}
              </motion.span>
            </p>
          ))}
        </div>
        <div className="leading-none">
          <h1 className="text-white text-[15vw] sm:text-[12vw] md:text-[10vw] font-bold">
            Digital
          </h1>
          <h1 className="text-white text-[15vw] sm:text-[12vw] md:text-[10vw] font-bold">
            Design
          </h1>
          <h1 className="text-white text-[15vw] sm:text-[12vw] md:text-[10vw] font-bold">
            Experiences
          </h1>
        </div>
        <div className="mt-6 sm:mt-12 text-white max-w-[90%] sm:max-w-[70%] md:max-w-[50%]">
          <p className="text-[4vw] sm:text-[2.5vw] md:text-[1.2vw] leading-relaxed">
            We help experience-driven companies thrive by making their audience
            feel the refined intricacies of their brand and product in the
            digital space. Unforgettable journeys start with a click.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Landingpage;
