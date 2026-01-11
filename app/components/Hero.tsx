"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=150%", // Longer scroll distance for better feel
          scrub: true,
          pin: true,
        },
      });

      // Animation:
      // 1. Text moves up and out or fades
      // 2. Video container moves UP from bottom and EXPANDS to fill screen
      // 3. Background darkens

      tl.to(
        textContainerRef.current,
        {
          y: -100,
          opacity: 0,
          duration: 1
        }
      )
      .to(
        videoContainerRef.current,
        {
          width: "95%",
          height: "90vh",
          bottom: "50%",
          y: "50%", // Centering trick along with bottom 50%
          borderRadius: "20px",
          ease: "power2.inOut",
          duration: 2
        },
        "<" // Start with text fade
      )
      .to(
          containerRef.current,
          {
              backgroundColor: "#0A0A0A",
              duration: 2
          },
          "<"
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full bg-[#F5F5F0] flex flex-col items-center pt-20 overflow-hidden"
    >
      <div className="absolute top-8 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
         <span className="text-[10px] tracking-widest uppercase font-semibold text-gray-500">An official website of the United States Government</span>
      </div>

      <div ref={textContainerRef} className="max-w-6xl mx-auto z-10 text-center relative">
        <h1 className="text-[12vw] leading-[0.85] font-bold tracking-tight text-[#0A0A0A] mb-8">
          Real Food <br /> Starts Here
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-700 leading-relaxed mb-10">
          Better health begins on your plate—not in your medicine cabinet.
          The new Dietary Guidelines for Americans defines real food as whole, nutrient-dense,
          and naturally occurring, placing them back at the center of our diets.
        </p>
      </div>

       {/* Video Container
           Initial: Centered horizontally, pushed down to peel like "more below"
           Aspect: Closer to 16:9 or 4:3 default, not super wide bar.
       */}
       <div
        ref={videoContainerRef}
        className="absolute bottom-[-15vh] left-1/2 -translate-x-1/2 w-[50%] h-[50vh] bg-black rounded-[30px] overflow-hidden z-20 shadow-2xl"
       >
         <video
            src="/hero-video.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-90"
         />

         <div className="absolute bottom-6 right-6 flex items-center gap-3 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full cursor-pointer hover:bg-white/30 transition shadow-lg">
             <span className="text-white text-sm font-medium">View the Announcement</span>
             <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                 <div className="w-0 h-0 border-l-[6px] border-l-black border-y-[4px] border-y-transparent ml-0.5"></div>
             </div>
         </div>
       </div>
    </section>
  );
}
