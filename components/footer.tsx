"use client"

import { useEffect, useState } from "react"

export default function Footer() {
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true)
      }
    })
    const element = document.getElementById("footer-section")
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const currentYear = new Date().getFullYear()

  return (
    <footer id="footer-section" className="bg-black text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div
            className={`transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <h4 className="font-bold mb-4 bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
              bithead
            </h4>
            <p className="text-sm opacity-80">
              Crafting beautiful web experiences with modern technologies and creative solutions.
            </p>
          </div>

          <div
            className={`transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            style={{ transitionDelay: "0.1s" }}
          >
            <h4 className="font-bold mb-4 text-yellow-500">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { name: "About", href: "#about" },
                { name: "Projects", href: "#projects" },
                { name: "Skills", href: "#skills" },
                { name: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="opacity-80 hover:opacity-100 hover:text-yellow-500 transition-all duration-300 transform hover:translate-x-2 inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            style={{ transitionDelay: "0.2s" }}
          >
            <h4 className="font-bold mb-4 text-orange-500">Follow</h4>
            <ul className="space-y-2 text-sm">
              {[
                { name: "GitHub", href: "https://github.com" },
                { name: "LinkedIn", href: "https://linkedin.com" },
                { name: "Twitter", href: "https://twitter.com" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opacity-80 hover:opacity-100 hover:text-orange-500 transition-all duration-300 transform hover:translate-x-2 inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            style={{ transitionDelay: "0.3s" }}
          >
            <h4 className="font-bold mb-4 text-yellow-500">Contact</h4>
            <p className="text-sm opacity-80 mb-2">📧 hello@bithead.dev</p>
            <p className="text-sm opacity-80">💼 Open for opportunities</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm opacity-80">
          <p>&copy; {currentYear} bithead. All rights reserved. Built with passion and coffee. ☕</p>
        </div>
      </div>
    </footer>
  )
}
