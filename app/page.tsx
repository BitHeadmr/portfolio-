"use client";
import About from "@/components/About";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/projects";
import Skills from "@/components/Skills";


export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <Hero/>
      <About/>
      <Projects/>
      <Skills/>
      <Contact/>
      <Footer/>
    </main>
  );
}
