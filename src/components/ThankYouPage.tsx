"use client";
import React, { useEffect, useRef } from "react";
import Lottie from "lottie-react";
import HappyAnimation from "../../public/lottie/HappyAnimation.json";
import { Heart, Sparkles } from "lucide-react";
import gsap from "gsap";

interface ThankYouPageProps {
  onFinish: () => void;
}

const ThankYouPage: React.FC<ThankYouPageProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(
      containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1, ease: "power2.out" },
    );
    tl.fromTo(
      contentRef.current,
      { y: 50, opacity: 0, scale: 0.9 },
      { y: 0, opacity: 1, scale: 1, duration: 1, ease: "back.out(1.2)" },
      "-=0.5",
    );

    // Floating particles or secondary animations can be added here
    gsap.to(".thank-sparkle", {
      y: -20,
      opacity: 0.5,
      duration: "random(2, 4)",
      repeat: -1,
      yoyo: true,
      stagger: 0.3,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-100 bg-black flex items-center justify-center p-6 overflow-x-hidden overflow-y-auto select-none"
    >
      {/* Dynamic Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/20 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-emerald-600/20 blur-[150px] rounded-full animate-pulse delay-1000" />
      </div>

      <div
        ref={contentRef}
        className="relative z-10 max-w-2xl w-full text-center space-y-4 md:space-y-8"
      >
        <div className="relative inline-block">
          <div className="w-full max-w-[280px] md:max-w-[400px] mx-auto">
            <Lottie
              animationData={HappyAnimation}
              loop={true}
              style={{ width: "100%", height: "auto" }}
            />
          </div>
          {/* Floating icons around lottie */}
          <Heart
            className="absolute -top-2 -left-2 md:-top-4 md:-left-4 text-red-500 fill-red-500/30 thank-sparkle"
            size={24}
          />
          <Sparkles
            className="absolute -bottom-2 -right-2 md:-bottom-4 md:-right-4 text-yellow-500 thank-sparkle"
            size={24}
          />
        </div>

        <div className="space-y-4 md:space-y-6 px-4">
          <h1 className="text-4xl md:text-7xl font-black text-white tracking-tight leading-tight">
            অশেষ{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-emerald-400">
              ধন্যবাদ!
            </span>{" "}
            ❤️
          </h1>

          <div className="space-y-3 md:space-y-4">
            <p className="text-lg md:text-2xl text-zinc-300 font-medium leading-relaxed">
              আপনার এই ভালোবাসাটুকু আমাদের উৎসবের আনন্দকে বহুগুণ বাড়িয়ে দিয়েছে।
            </p>
            <p className="text-base text-zinc-500 max-w-sm md:max-w-lg mx-auto leading-relaxed">
              দোয়া করি এবারের ঈদ আপনার এবং আপনার পরিবারের জন্য বয়ে আনুক অনাবিল
              শান্তি আর অনিঃশেষ সুখ। আপনি সত্যি এক অনন্য মনের অধিকারী! ✨
            </p>
          </div>
        </div>

        <div className="pt-4 md:pt-8">
          <p className="text-[10px] md:text-sm font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-white/20">
            Eid Al-Fitr 2026 &bull; Special Memories
          </p>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[40px_40px] pointer-events-none" />
    </div>
  );
};

export default ThankYouPage;
