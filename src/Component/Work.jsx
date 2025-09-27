import React from "react";
import { motion } from "framer-motion";

const Work = () => {
  return (
    <div className="w-full relative bg-black text-white px-4 sm:px-8">
      <h1 className="text-[18vw] sm:text-[12vw] md:text-[8vw] mt-12 sm:mt-16 overflow-hidden">
        <motion.span
          initial={{ rotate: 90, y: "40%", opacity: 0 }}
          whileInView={{ rotate: 0, y: 0, opacity: 1 }}
          transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.8 }}
          viewport={{ once: true }}
          className="inline-block origin-left"
        >
          Work
        </motion.span>
      </h1>
      <div className="flex flex-col lg:flex-row justify-between gap-8 lg:gap-12 mt-8">
        <div className="relative w-full lg:w-[45%] h-[60vh] sm:h-[70vh] lg:h-[80vh] group overflow-hidden mx-auto">
          <video
            className="w-full h-full object-cover absolute top-0 left-0"
            src="https://player.vimeo.com/progressive_redirect/playback/1047169994/rendition/720p/file.mp4?loc=external&log_user=0&signature=780c70237c241a1fe7a4b3837cad974ed7fb98f38cd2e6f912752ff9e44107ee"
            muted
            autoPlay
            loop
          ></video>
          <img
            className="absolute top-0 left-0 w-full h-full object-cover z-10 transition-opacity duration-500 group-hover:opacity-0"
            src="https://a.storyblok.com/f/133769/2400x2990/729680ed7f/ottografie-2025-hero.jpg/m/2400x2990/filters:quality(80)"
            alt=""
          />
        </div>
        <div className="w-full lg:w-[45%] flex flex-col gap-6 mx-auto">
          <h3 className="font-semibold text-base sm:text-lg">+Featured Projects</h3>
          <h1 className="font-semibold text-[4vw] sm:text-[2.5vw] md:text-[1.5vw] leading-snug">
            Highlights of cases that we passionately built with forward-thinking
            clients and friends over the years
          </h1>
          <div className="relative w-full h-[40vh] sm:h-[50vh] md:h-[60vh] overflow-hidden">
            <video
              className="w-full h-full object-cover absolute top-0 left-0"
              src="https://player.vimeo.com/progressive_redirect/playback/1020697798/rendition/720p/file.mp4?loc=external&log_user=0&signature=cd45f23683db91c40f08a3f4a31ba153f1e93eac3d4f98cb3ca4b651b8830d04"
              muted
              autoPlay
              loop
            ></video>
            <img
              className="absolute top-0 left-0 w-full h-full object-cover z-10 transition-opacity duration-500 hover:opacity-0"
              src="https://a.storyblok.com/f/133769/2409x3000/c155d3e27e/amaterasu-hero.jpg/m/1300x1619/filters:quality(90)"
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row justify-between gap-8 lg:gap-12 mt-12">
        <div className="w-full lg:w-[45%] flex flex-col gap-6 mx-auto">
          <h3 className="font-semibold text-base sm:text-lg text-white">+Featured Projects</h3>
          <h1 className="font-semibold text-[4vw] sm:text-[2.5vw] md:text-[1.5vw] leading-snug text-white">
            Highlights of cases that we passionately built with forward-thinking
            clients and friends over the years
          </h1>
          <div className="relative w-full h-[35vh] sm:h-[45vh] md:h-[50vh] overflow-hidden">
            <video
              className="w-full h-full object-cover absolute top-0 left-0"
              src="https://player.vimeo.com/progressive_redirect/playback/1001982172/rendition/720p/file.mp4?loc=external&log_user=0&signature=b92eb1ab8119f2ffaaa03f075ef271714f5ee63065ee8d29f4e188ce30202de0"
              muted
              autoPlay
              loop
            ></video>
            <img
              className="absolute top-0 left-0 w-full h-full object-cover z-10 transition-opacity duration-500 hover:opacity-0"
              src="https://a.storyblok.com/f/133769/2409x3000/cfd16e1a58/cambium-carbon-hero.jpg/m/1300x1619/filters:quality(90)"
              alt=""
            />
          </div>
        </div>
        <div className="relative w-full lg:w-[45%] h-[50vh] sm:h-[60vh] md:h-[70vh] mx-auto group overflow-hidden">
          <video
            className="w-full h-full object-cover absolute top-0 left-0"
            src="https://player.vimeo.com/progressive_redirect/playback/927016456/rendition/720p/file.mp4?loc=external&log_user=0&signature=270ce5ba6bf44a717c74cf85de5f3de1d33a36ba5205b660e5e23b873199d71a"
            muted
            autoPlay
            loop
          ></video>
          <img
            className="absolute top-0 left-0 w-full h-full object-cover z-10 transition-opacity duration-500 group-hover:opacity-0"
            src="https://a.storyblok.com/f/133769/2400x2990/61c001bac1/columbia-pictures-hero.jpg/m/2400x2990/filters:quality(80)"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};
export default Work;
