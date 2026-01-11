"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function NewPyramid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  const classicPyramidRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLDivElement>(null); // "For decades..."

  const text2Ref = useRef<HTMLDivElement>(null); // "We can solve..."
  const text3Ref = useRef<HTMLDivElement>(null); // "For the first time..."
  const text4Ref = useRef<HTMLDivElement>(null); // "science and common sense"

  const textIntroRef = useRef<HTMLDivElement>(null); // "Introducing"
  const textNewRef = useRef<HTMLDivElement>(null); // "The New Pyramid"
  const headerPillRef = useRef<HTMLDivElement>(null);

  // Split text for highlight animation
  const text1Content = "For decades we've been misled by guidance that prioritized highly processed food, and are now facing rates of unprecedented chronic disease.";
  const text1Words = text1Content.split(" ");

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=700%", // Increased scroll distance
          pin: true,
          scrub: true,
        },
      });

      // Elements
      const words = ".highlight-word";

      // Initial States
      gsap.set([text2Ref.current, text3Ref.current, text4Ref.current, textIntroRef.current, textNewRef.current], { autoAlpha: 0 });
      gsap.set(bgRef.current, { backgroundColor: "#FF0000" }); // Start Red
      gsap.set(words, { opacity: 0.2 }); // Dimmed words initially

      // Timeline

      // 1. Transition Red -> Black
      tl.to(bgRef.current, { backgroundColor: "#0A0A0A", duration: 1 })

      // 2. Show Classic Pyramid (Scale/Fade In)
        .from(classicPyramidRef.current, { autoAlpha: 0, scale: 0.8, duration: 1 }, "<")
        .from(text1Ref.current, { autoAlpha: 0, y: 20, duration: 0.5 }, "-=0.5")

      // 3. Text Highlight Animation (Word by Word)
        .to(words, { opacity: 1, duration: 0.5, stagger: 0.05 }) // Staggered highlight

      // 4. Fade Out Pyramid + Text 1
        .to([classicPyramidRef.current, text1Ref.current], { autoAlpha: 0, duration: 0.5 }) // Reduced delay

      // 5. Text 2: "We can solve..." (Slide Up + Blur In)
        .fromTo(text2Ref.current,
            { autoAlpha: 0, y: "15vh", filter: "blur(0px)" }, // Reduced start distance, NO BLUR
            { autoAlpha: 1, y: "0", filter: "blur(0px)", duration: 1.5, ease: "power2.out" } // Increased duration
        )
        .to(text2Ref.current, { autoAlpha: 0, duration: 0.5, delay: 1 }) // Increased delay (hold time)

      // 6. Text 3: "For the first time..."
        .to(text3Ref.current, { autoAlpha: 1, duration: 1 })

      // 7. Text 4: "...science and common sense."
        .to(text4Ref.current, { autoAlpha: 1, duration: 1 })

      // 8. Fade Out Text 3 & 4
        .to([text3Ref.current, text4Ref.current], { autoAlpha: 0, duration: 0.5, delay: 1 })

      // 9. "Introducing"
        .to(textIntroRef.current, { autoAlpha: 1, duration: 0.5 })
        .to(textIntroRef.current, { autoAlpha: 0, duration: 0.5, delay: 0.5 })
        .to(headerPillRef.current, { autoAlpha: 0, duration: 0.5 }, "<") // Hide pill here

      // 10. BG Black -> Cream
        .to(bgRef.current, { backgroundColor: "#F5F5F0", duration: 1 })

      // 11. "The New Pyramid"
        .to(textNewRef.current, { autoAlpha: 1, scale: 1, startAt: { scale: 0.9 }, duration: 1, ease: "back.out(1.7)" });

    }, containerRef);

    return () => ctx.revert();
  }, [text1Words]); // Add words dep if needed

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden">
        {/* Dynamic Background */}
        <div ref={bgRef} className="absolute inset-0 bg-[#0A0A0A] w-full h-full z-0 pointer-events-none" />

         {/* Header Pill */}
       <div ref={headerPillRef} className="absolute top-8 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full border border-[#333] bg-[#1a1a1a] text-xs tracking-wide z-50 text-gray-400">
        State of Our Health • • • •
      </div>

        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-4">

            {/* Stage 1: Classic Pyramid */}
             <div ref={classicPyramidRef} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                 {/*  Pyramid Image (GIF) */}
                 <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] mb-8 relative">
                    <img
                        src="/veg-pyramid.webp"
                        alt="Vegetable Pyramid"
                        className="w-full h-full object-contain"
                    />
                 </div>

                 <div ref={text1Ref} className="max-w-2xl px-4">
                     <p className="text-[#F5F5F0] text-xl md:text-2xl leading-relaxed">
                        {text1Words.map((word, i) => (
                            <span key={i} className="highlight-word inline-block mr-1.5 opacity-20">
                                {word}
                            </span>
                        ))}
                     </p>
                 </div>
             </div>

            {/* Stage 2: We can solve... */}
            <div ref={text2Ref} className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
                 <h2 className="text-[#F5F5F0] text-[4vw] font-bold tracking-tight opacity-0 text-center max-w-4xl leading-tight">
                     We can solve <br/> this crisis.
                 </h2>
            </div>

            {/* Stage 3: Callout */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none p-4">
                 <h2 ref={text3Ref} className="text-[#F5F5F0] text-[4vw] font-bold leading-tight max-w-5xl opacity-0 mb-4 text-center">
                     For the first time, we're <span className="text-gray-400">calling out the dangers of highly processed foods</span>
                 </h2>
                 <h2 ref={text4Ref} className="text-[#F5F5F0] text-[4vw] font-bold leading-tight max-w-5xl opacity-0 text-center">
                     science and common sense.
                 </h2>
            </div>

             {/* Stage 4: Introducing */}
             <div ref={textIntroRef} className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <h2 className="text-[#F5F5F0] text-[5vw] font-bold tracking-tighter opacity-0">
                     Introducing
                 </h2>
            </div>

             {/* Stage 5: The New Pyramid */}
             <div ref={textNewRef} className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <h2 className="text-[#0A0A0A] text-[8vw] font-black tracking-tighter uppercase leading-[0.85] opacity-0 text-center">
                     The New <br/> Pyramid
                 </h2>
            </div>

        </div>
    </section>
  );
}
