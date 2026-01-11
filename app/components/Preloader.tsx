"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Specific refs for each element to control individually
  const broccoliRef = useRef<HTMLDivElement>(null);
  const milkRef = useRef<HTMLDivElement>(null);
  const meatRef = useRef<HTMLDivElement>(null);

  const [complete, setComplete] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setComplete(true),
      });

      // Initial Setup (Handled largely by CSS but ensured here if needed)
      // Animation Sequence: Converge -> Lift

      // 1. Converge Phase
      tl.to([broccoliRef.current, milkRef.current, meatRef.current], {
        // We will animate individual properties below, this is just to group them if needed
        duration: 1.5,
        ease: "power2.inOut",
      });

      // Animate Broccoli to center
      tl.to(broccoliRef.current, {
        top: "40%",
        left: "45%",
        xPercent: -50,
        yPercent: -50,
        scale: 1, // Maintain or slight adjustment
        rotation: 45, // Keep tilt
        duration: 1.5,
        ease: "power2.inOut",
      }, 0);

      // Animate Milk to center (slightly right of broccoli)
      tl.to(milkRef.current, {
        top: "45%",
        right: "auto", // Clear right
        left: "55%",
        xPercent: -50,
        yPercent: -50,
        scale: 1,
        duration: 1.5,
        ease: "power2.inOut",
      }, 0);

      // Animate Meat to center (below)
      tl.to(meatRef.current, {
        bottom: "auto", // Clear bottom
        top: "60%",
        left: "50%",
        xPercent: -50,
        yPercent: -50,
        scale: 1,
        rotation: 10,
        duration: 1.5,
        ease: "power2.inOut",
      }, 0);


      // 2. Lift Phase
      tl.to(containerRef.current, {
        yPercent: -100,
        duration: 1.2,
        ease: "power4.inOut",
        delay: 0.2 // Brief pause after convergence
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  if (complete) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-[#1E8F43] flex items-center justify-center overflow-hidden"
    >
      <div className="relative w-full h-full max-w-[100vw] mx-auto">
         {/* Milk Carton - Initial: Right Side */}
         <div
            ref={milkRef}
            className="absolute top-[35%] right-[15%] w-[20vw] h-[30vw] z-20"
         >
            <Image
            src="/landing/3d-milk-carton-blue-and-white-package-box-with-cap-isolated-on-transparent-background-free-png.webp"
            alt="Milk"
            fill
            className="object-contain"
            priority
            />
        </div>

        {/* Broccoli - Initial: Top Left, Tilted */}
        <div
            ref={broccoliRef}
            className="absolute top-[10%] left-[20%] w-[25vw] h-[25vw] rotate-45 z-10"
        >
             <Image
            src="/landing/green-broccoli-icon-png.png"
            alt="Broccoli"
            fill
            className="object-contain"
            priority
            />
        </div>

        {/* Meat - Initial: Bottom Center */}
        <div
            ref={meatRef}
            className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-[25vw] h-[20vw] rotate-12 z-30"
        >
             <Image
            src="/landing/cooked-cartoon-leg-of-meat-drawing-png.webp"
            alt="Meat"
            fill
            className="object-contain"
            priority
            />
        </div>
      </div>
    </div>
  );
}
