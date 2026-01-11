"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Stats() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const redBlocksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=500%",
          pin: true,
          scrub: true,
        },
      });

      // Elements
      const step1Text = ".step-1-text";
      const step2Text = ".step-2-text";
      const step3Text = ".step-3-text";
      const step4Text = ".step-4-text";

      const box50 = ".box-50";
      const box75 = ".box-75";
      const box90 = ".box-90";

      const numbers = ".box-number"; // Target all numbers inside boxes

      // Initial States
      gsap.set([step2Text, step3Text, step4Text], { autoAlpha: 0 }); // Text hidden
      gsap.set([box50, box75, box90], { yPercent: 100, xPercent: 100 }); // Boxes offscreen

      // Timeline

      // Step 1: "America is sick" -> "50%"
      tl.to(step1Text, { autoAlpha: 0, duration: 0.5 })
        .to(step2Text, { autoAlpha: 1, duration: 0.5 })
        .to(box50, { yPercent: 0, xPercent: 0, duration: 1, ease: "power2.out" }, "<")

      // Step 2: "50%" -> "75%"
        .to(step2Text, { autoAlpha: 0, duration: 0.5, delay: 0.2 })
        .to(step3Text, { autoAlpha: 1, duration: 0.5 })
        .to(box75, { yPercent: 0, xPercent: 0, duration: 1, ease: "power2.out" }, "<")

      // Step 3: "75%" -> "90%"
        .to(step3Text, { autoAlpha: 0, duration: 0.5, delay: 0.2 })
        .to(step4Text, { autoAlpha: 1, duration: 0.5 })
        .to(box90, { yPercent: 0, xPercent: 0, duration: 1, ease: "power2.out" }, "<")

      // PRE-EXPANSION: Hide Text & Numbers
        .to([step4Text, numbers], { autoAlpha: 0, duration: 0.5 }, "+=0.2")

      // Final: Boxes expand to fill
        .to([box90, box75, box50], {
          scale: 25,
          duration: 2,
          ease: "power2.in"
        }, "<");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full bg-[#0A0A0A] text-[#F5F5F0] overflow-hidden"
    >
      {/* Header Pill */}
       <div className="absolute top-8 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full border border-[#333] bg-[#1a1a1a] text-xs tracking-wide z-50 text-gray-400">
        State of Our Health • • • •
      </div>

      <div className="relative h-full w-full max-w-7xl mx-auto flex items-center px-8 pointer-events-none">

        {/* Text Area - Left/Center - MOVED UP as per request */}
        <div ref={stepsRef} className="w-full max-w-3xl relative z-40 top-[-15%] pointer-events-auto">
            {/* ... Steps Text (Same as before) ... */}
            <div className="step-1-text absolute top-1/2 -translate-y-1/2 left-0 w-full">
                <p className="text-gray-500 text-lg mb-4">The State of Our Health</p>
                <h2 className="text-[6vw] leading-[1] font-bold tracking-tight">
                    America is sick. <br/> The data is clear.
                </h2>
            </div>
             <div className="step-2-text absolute top-1/2 -translate-y-1/2 left-0 w-full opacity-0 invisible">
                <p className="text-gray-500 text-lg mb-4">The State of Our Health</p>
                <h2 className="text-[5vw] leading-[1.1] font-bold">
                    <span className="text-[#FF3333]">50%</span> of Americans have <br/>
                    <span className="text-[#FF3333]">prediabetes or diabetes</span>
                </h2>
            </div>
             <div className="step-3-text absolute top-1/2 -translate-y-1/2 left-0 w-full opacity-0 invisible">
                <p className="text-gray-500 text-lg mb-4">The State of Our Health</p>
                <h2 className="text-[5vw] leading-[1.1] font-bold">
                    <span className="text-[#FF3333]">75%</span> of adults report <br/>
                    having at least one <br/>
                    <span className="text-[#FF3333]">chronic condition</span>
                </h2>
            </div>
             <div className="step-4-text absolute top-1/2 -translate-y-1/2 left-0 w-full opacity-0 invisible">
                <p className="text-gray-500 text-lg mb-4">The State of Our Health</p>
                <h2 className="text-[5vw] leading-[1.1] font-bold">
                   <span className="text-[#FF3333]">90%</span> of U.S. healthcare <br/>
                    spending goes to treating <br/>
                    <span className="text-[#FF3333]">chronic disease</span>
                </h2>
            </div>
        </div>
      </div>

       {/* Red Blocks - Right/Bottom Layered - MOVED OUTSIDE CONTAINER */}
        <div ref={redBlocksRef} className="absolute inset-0 pointer-events-none z-10 box-border overflow-hidden">
            {/* Box 50 - Smallest, Topmost (z-30) */}
             <div className="box-50 absolute right-0 bottom-0 w-[40vh] h-[40vh] bg-[#E00] flex items-start justify-start p-6 z-30">
                <span className="box-number text-[8vh] font-bold text-black leading-none">50%</span>
             </div>

             {/* Box 75 - Medium, Middle (z-20) */}
             <div className="box-75 absolute right-0 bottom-0 w-[60vh] h-[60vh] bg-[#D00] flex items-start justify-start p-8 z-20">
                 <span className="box-number text-[10vh] font-bold text-black leading-none">75%</span>
             </div>

             {/* Box 90 - Largest, Bottom (z-10) */}
             <div className="box-90 absolute right-0 bottom-0 w-[90vh] h-[90vh] bg-[#F00] flex items-start justify-start p-10 z-10">
                <span className="box-number text-[12vh] font-bold text-black leading-none">90%</span>
             </div>
        </div>

    </section>
  );
}
