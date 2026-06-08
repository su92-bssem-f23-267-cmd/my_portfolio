"use client";

import CustomCursor from "@/components/CustomCursor";
import WhatsAppButton from "@/components/WhatsAppButton";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen text-foreground bg-background overflow-hidden selection:bg-primary selection:text-white">
      {/* Background radial highlight */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/5 blur-[150px]" />
      </div>

      {/* Global Interactive Cursor */}
      <CustomCursor />

      {/* Fixed Floating WhatsApp Button */}
      <WhatsAppButton />

      {/* Main layout container */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation */}
        <Navbar />

        {/* Portfolio Sections */}
        <main className="flex-grow">
          {/* Section 1: Hero */}
          <Hero />

          {/* Section 2: About Me */}
          <About />

          {/* Section 3: Skills Showcase */}
          <Skills />

          {/* Section 4: Services Offered */}
          <Services />

          {/* Section 5: Projects Grid Portfolio */}
          <Projects />

          {/* Section 6: Experience Timeline */}
          <Experience />

          {/* Section 7: Testimonials Slide Carousel */}
          <Testimonials />

          {/* Section 8: Interactive Contact Details Form */}
          <Contact />
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </div>
  );
}
