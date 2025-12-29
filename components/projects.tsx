"use client"

import Image from "next/image"
import { useState, useEffect } from "react"

export default function Projects() {
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true)
      }
    })
    const element = document.getElementById("projects-section")
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-featured shopping platform with payment integration and real-time inventory management.",
      tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
      image: "/ecommerce-website-homepage.png",
      link: "#",
    },
    {
      title: "Task Management App",
      description: "Collaborative task management tool with real-time updates and team collaboration features.",
      tags: ["Next.js", "TypeScript", "WebSocket", "MongoDB"],
      link: "#",
      image: "/task-management-app-interface.png",
    },
    {
      title: "Portfolio Website",
      description: "Modern, responsive portfolio showcasing projects with smooth animations and excellent UX.",
      tags: ["React", "Tailwind CSS", "Next.js", "Framer Motion"],
      image: "/portfolio-website-design.png",
      link: "#",
    },
    {
      title: "AI Chat Application",
      description: "Intelligent chatbot with machine learning integration for natural language processing.",
      tags: ["React", "Python", "TensorFlow", "FastAPI"],
      image: "/chat-ai-application.jpg",
      link: "#",
    },
  ]

  return (
    <section id="projects-section" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2
          className={`text-4xl font-bold mb-12 text-center transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          Featured{" "}
          <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <a
              key={project.title}
              href={project.link}
              className={`group bg-card border border-border rounded-xl overflow-hidden hover:border-yellow-500 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: isInView ? `${index * 0.1}s` : "0s" }}
            >
              <div className="relative h-48 overflow-hidden bg-muted">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-yellow-600 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-foreground/70 mb-4 text-sm leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-700 text-xs rounded-full font-medium border border-yellow-500/30 hover:border-yellow-500 transition-all duration-300 transform hover:scale-110"
                      style={{ transitionDelay: `${tagIndex * 0.05}s` }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-2 text-yellow-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  View Project
                  <span className="transform group-hover:translate-x-2 transition-transform duration-300">→</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
