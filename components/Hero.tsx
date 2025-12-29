"use client";

import Image from "next/image";
import { useEffect, useState, useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-label="Hero section"
      className="relative min-h-screen flex items-center justify-center pt-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto text-center w-full">
        <div
          className={`transition-all duration-1000 ease-out motion-reduce:transition-none ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {/* Avatar */}
          <div className="mb-10 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 blur-md opacity-70 animate-pulse" />
              <div className="relative rounded-full overflow-hidden border-4 border-yellow-500 bg-gradient-to-br from-yellow-100 to-orange-100">
                <Image
                  src="/developer-avatar.png"
                  alt="Developer Avatar"
                  width={220}
                  height={220}
                  className="w-28 h-28 md:w-32 md:h-32 object-cover rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-5xl sm:text-7xl font-bold mb-6 tracking-tight">
            Hey, I&apos;m{" "}
            <span className="bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-600 bg-clip-text text-transparent">
              Bithead
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-foreground/70 mb-8 leading-relaxed">
            Full-stack Developer · Problem Solver · Coffee Enthusiast
          </p>

          {/* Description */}
          <p className="text-lg text-foreground/60 mb-12 max-w-2xl mx-auto">
            I craft beautiful, high-performance web experiences using modern
            technologies. Let’s build something amazing together.
          </p>

          {/* CTAs */}
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="#projects"
              className="px-8 py-3 rounded-lg font-semibold bg-gradient-to-r from-yellow-500 to-orange-500 text-black
                         hover:shadow-xl hover:shadow-yellow-500/40 transition-transform duration-300
                         hover:-translate-y-1 active:translate-y-0"
            >
              View My Work
            </a>

            <a
              href="#contact"
              className="px-8 py-3 rounded-lg font-semibold border-2 border-yellow-500 text-yellow-600
                         hover:bg-yellow-500/10 hover:shadow-lg transition-transform duration-300
                         hover:-translate-y-1 active:translate-y-0"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Floating accents */}
        <div className="pointer-events-none mt-20 relative h-40 hidden md:block">
          <div className="absolute left-10 top-0 w-12 h-12 rounded-lg bg-yellow-500/20 animate-bounce" />
          <div className="absolute right-10 top-10 w-16 h-16 rounded-full border-2 border-orange-500/30 animate-bounce delay-150" />
          <div className="absolute left-1/2 bottom-0 w-10 h-10 rounded-lg bg-orange-500/20 animate-bounce delay-300" />
        </div>
      </div>
    </section>
  );
}
