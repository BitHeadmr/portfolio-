"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
const About = () => {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
      }
    });
    const element = document.getElementById("about-section");
    if (element) observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      id="about-section"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          className={`text-4xl font-bold mb-12 text-center transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          About{" "}
          <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
            Me
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            className={`space-y-6 transition-all duration-700 ${
              isInView
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-yellow-600">
                Who Am I?
              </h3>
              <p className="text-lg text-foreground/80 leading-relaxed">
                I'm a passionate developer with a love for creating clean,
                user-centric web applications. With expertise in frontend and
                backend technologies, I transform ideas into elegant solutions.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-orange-600">
                What I Do
              </h3>
              <p className="text-lg text-foreground/80 leading-relaxed">
                I specialize in building responsive web applications, optimizing
                performance, and creating delightful user experiences. From
                concept to deployment, I handle it all.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-yellow-600">
                Beyond Coding
              </h3>
              <p className="text-lg text-foreground/80 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies,
                contributing to open source, or enjoying coffee while
                brainstorming my next project.
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-orange-500 transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                GitHub →
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 border-2 border-yellow-500 text-yellow-600 font-semibold rounded-lg hover:bg-yellow-500/10 transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                LinkedIn →
              </a>
            </div>
          </div>

          <div
            className={`transition-all duration-700 ${
              isInView
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
              <div className="relative rounded-2xl overflow-hidden border-4 border-yellow-500 bg-gradient-to-br from-yellow-100 to-orange-100 p-2 group hover:shadow-2xl transition-shadow duration-300">
                <Image
                  src="/developer-workspace.jpg"
                  alt="Developer at work"
                  width={400}
                  height={400}
                  className="rounded-xl w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
