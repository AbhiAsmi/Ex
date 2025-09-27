import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { Power4 } from "gsap";

const Bottom = () => {
  const reelref = useRef(null);
  const playref = useRef(null);
  const parent = useRef(null);
  const videoref = useRef(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: parent.current,
        start: "top",
        end: "bottom",
        pin: true,
        scrub: 1,
      },
    });

    tl.from(playref.current, { x: -400 }, 0)
      .from(reelref.current, { x: 400 }, 0)
      .to(
        videoref.current,
        {
          width: "100%",
          height: "100%",
          duration: 2,
          ease: Power4,
        },
        0
      );
  });

  return (
    <div ref={parent} className="w-full h-screen bg-black relative overflow-hidden">
      <h4 className="absolute top-6 left-1/2 -translate-x-1/2 text-white text-sm sm:text-lg md:text-xl font-light tracking-wide">
        Work in Motion
      </h4>
      <div
        ref={videoref}
        className="absolute left-1/2 top-1/2 w-[60%] sm:w-[40%] md:w-[20%] aspect-video -translate-x-1/2 -translate-y-1/2 bg-cyan-600"
      >
        <video
          className="h-full w-full object-cover"
          src="https://player.vimeo.com/progressive_redirect/playback/724832427/rendition/1080p/file.mp4?loc=external&log_user=0&signature=0ed44a0255edf7f44c0925e951a269426f3f4eb5a6c46f83df7da03d07e795aa"
          muted
          autoPlay
          loop
        ></video>
      </div>
      <div className="absolute top-1/3 w-[90%] left-[5%] flex justify-between items-center text-white">
        <h1
          ref={reelref}
          className="text-[12vw] sm:text-[10vw] md:text-[8vw] font-semibold leading-none"
        >
          Play
        </h1>
        <h1
          ref={playref}
          className="text-[12vw] sm:text-[10vw] md:text-[8vw] font-semibold leading-none"
        >
          Reel
        </h1>
      </div>
    </div>
  );
};

export default Bottom;
