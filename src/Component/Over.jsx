import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { Power4 } from "gsap";
import { motion } from "framer-motion";

const Over = () => {
  const divref1 = useRef(null);
  const divref2 = useRef(null);
  const divref3 = useRef(null);
  const divref4 = useRef(null);
  const imageref = useRef(null);
  const spreadref = useRef(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: imageref.current,
        start: "top",
        end: "bottom",
        scrub: 1,
      },
    });

    tl.to(divref1.current, { x: -200, ease: Power4, duration: 3 }, 0)
      .to(divref2.current, { x: 250, ease: Power4, duration: 3 }, 0)
      .to(divref3.current, { x: -300, ease: Power4, duration: 3 }, 0)
      .to(divref4.current, { x: 350, ease: Power4, duration: 3 }, 0);
  });

  return (
    <div ref={imageref} className="h-[230vh] sm:h-[280vh] w-full bg-white relative overflow-hidden">
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[80%] sm:w-[60%] md:w-[25%] h-[60vh] sm:h-[80vh] md:h-[90vh]">
        <img
          className="w-full h-full object-cover"
          src="https://a.storyblok.com/f/133769/748x1278/5784aa7150/home-news-1.jpg/m/1200x2050/filters:quality(90)"
          alt=""
        />
      </div>
      <div
        ref={divref1}
        className="absolute top-[20%] left-[10%] w-[60%] sm:w-[40%] md:w-[25%] h-[25vh] sm:h-[30vh] md:h-[30vh]"
      >
        <video
          className="w-full h-full object-cover"
          src="https://a.storyblok.com/f/133769/x/9c433c7aac/home-news-diesel-be-a-follower.mp4"
          muted
          autoPlay
          loop
        ></video>
      </div>

      <div
        ref={divref2}
        className="absolute top-[15%] left-[50%] w-[30%] sm:w-[20%] md:w-[12%] h-[25vh] sm:h-[30vh] md:h-[35vh]"
      >
        <img
          className="w-full h-full object-cover"
          src="https://a.storyblok.com/f/133769/348x494/21becfd449/home-news-3.jpg/m/1200x1703/filters:quality(90)"
          alt=""
        />
      </div>

      <div
        ref={divref3}
        className="absolute top-[50%] left-[5%] w-[70%] sm:w-[40%] md:w-[27%] h-[25vh] sm:h-[30vh] md:h-[35vh]"
      >
        <img
          className="w-full h-full object-cover"
          src="https://a.storyblok.com/f/133769/758x508/8a1ff60d00/home-news-4.jpg/m/1200x804/filters:quality(90)"
          alt=""
        />
      </div>

      <div
        ref={divref4}
        className="absolute top-[50%] left-[55%] w-[60%] sm:w-[35%] md:w-[22%] h-[25vh] sm:h-[35vh] md:h-[40vh]"
      >
        <video
          className="w-full h-full object-cover"
          src="https://a.storyblok.com/f/133769/x/88b4bf7989/news-rino-pelle.mp4"
          muted
          autoPlay
          loop
        ></video>
      </div>
      <div className="absolute top-[65%] left-1/2 -translate-x-1/2 w-[90%] sm:w-[70%] md:w-[50%] flex flex-col justify-center items-center text-center">
        <h3 className="text-black text-base sm:text-lg md:text-xl font-semibold mb-2">
          + in the media
        </h3>
        <div className="text-[12vw] sm:text-[10vw] md:text-[8vw] font-black leading-none h-[50vh] overflow-hidden w-full">
          <motion.span
            initial={{ rotate: 90, y: "40%", opacity: 0 }}
            whileInView={{ rotate: 0, y: 0, opacity: 1 }}
            transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.8 }}
            viewport={{ once: true }}
            className="inline-block origin-left"
          >
            Spread
          </motion.span>
          <br />
          <motion.span
            initial={{ rotate: 90, y: "40%", opacity: 0 }}
            whileInView={{ rotate: 0, y: 0, opacity: 1 }}
            transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.8 }}
            viewport={{ once: true }}
            className="inline-block origin-left"
          >
            the news
          </motion.span>
        </div>
        <p className="text-sm sm:text-base md:text-lg mt-4 text-gray-800 max-w-xl">
          Find out more about our work on these <br />
          leading design and technology platforms.
        </p>
        <div className="mt-4 flex items-center gap-2 group cursor-pointer">
          <span className="w-2 h-2 rounded-full bg-black group-hover:scale-125 transition-transform"></span>
          <span className="border-b border-black text-black group-hover:underline">
            Browse all news
          </span>
        </div>
      </div>
    </div>
  );
};

export default Over;
