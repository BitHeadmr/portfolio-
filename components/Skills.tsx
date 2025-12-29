"use client";

import { useEffect, useState } from "react";

export default function Skills() {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
      }
    });
    const element = document.getElementById("skills-section");
    if (element) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      category: "Frontend",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript"],
      icon: "🎨",
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST APIs"],
      icon: "⚙️",
    },
    {
      category: "Tools & Others",
      skills: ["Git", "Docker", "AWS", "VS Code", "Figma"],
      icon: "🛠️",
    },
  ];

  return (
    <section
      id="skills-section"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          className={`text-4xl font-bold mb-12 text-center transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          My{" "}
          <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
            Skills
          </span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {skillCategories.map((cat, index) => (
            <div
              key={cat.category}
              className={`bg-card border border-border rounded-xl p-6 hover:border-yellow-500 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 ${
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: isInView ? `${index * 0.15}s` : "0s" }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{cat.icon}</span>
                <h3 className="text-xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                  {cat.category}
                </h3>
              </div>

              <ul className="space-y-3">
                {cat.skills.map((skill, skillIndex) => (
                  <li
                    key={skill}
                    className="flex items-center gap-3 text-foreground/80 group cursor-pointer"
                    style={{ transitionDelay: `${skillIndex * 0.1}s` }}
                  >
                    <span className="w-3 h-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full group-hover:scale-150 transition-transform duration-300"></span>
                    <span className="group-hover:text-yellow-600 group-hover:translate-x-2 transition-all duration-300 font-medium">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-foreground/60">Proficiency</span>
                  <span className="text-yellow-600 font-semibold">
                    Advanced
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full transition-all duration-1000 ease-out ${
                      isInView ? "w-full" : "w-0"
                    }`}
                    style={{ transitionDelay: `${index * 0.2}s` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
