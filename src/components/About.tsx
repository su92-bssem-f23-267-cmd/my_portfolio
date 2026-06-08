"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { HiAcademicCap, HiBriefcase, HiCode, HiLightningBolt } from "react-icons/hi";

const stats = [
  { icon: HiCode, value: "50+", label: "Projects Completed" },
  { icon: HiBriefcase, value: "3+", label: "Years Experience" },
  { icon: HiLightningBolt, value: "30+", label: "Happy Clients" },
  { icon: HiAcademicCap, value: "12+", label: "Technologies" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[150px]" />

      <div ref={ref} className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 block">
            About Me
          </span>
          <h2 className="section-title mb-4">
            Passionate <span className="gradient-text">Developer</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Crafting digital experiences that merge aesthetics with functionality
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: About Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="glass-card p-8 sm:p-10">
              <h3 className="text-2xl font-bold mb-4">
                Building the <span className="gradient-text-primary">Future</span>, One Line at a Time
              </h3>
              <div className="space-y-4 text-text-muted leading-relaxed">
                <p>
                  I&apos;m <strong className="text-foreground">Muhammad Rizwan</strong>, a dedicated Software Engineer
                  with a passion for creating innovative digital solutions. I specialize in
                  Full Stack Web Development using the MERN stack, Next.js, and NestJS.
                </p>
                <p>
                  My journey in technology started at <strong className="text-foreground">Superior University Lahore</strong>,
                  where I pursued my degree in Software Engineering. Since then, I&apos;ve been
                  building scalable web applications, mobile apps, and AI-powered automation
                  solutions for businesses worldwide.
                </p>
                <p>
                  I believe in writing clean, maintainable code and delivering products that
                  not only meet but exceed client expectations. My expertise spans from
                  database architecture to frontend design, making me a truly versatile
                  full-stack developer.
                </p>
              </div>

              {/* Education Card */}
              <div className="mt-8 p-4 rounded-xl bg-surface-light/60 border border-border">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <HiAcademicCap className="text-primary text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Software Engineering</h4>
                    <p className="text-text-muted text-sm">Superior University, Lahore</p>
                    <p className="text-primary/70 text-xs mt-1">Bachelor&apos;s Degree</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                className="glass-card glass-card-hover p-6 text-center group cursor-default"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-primary/15 to-secondary/10 border border-primary/15 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="text-2xl text-primary" />
                </div>
                <div className="text-3xl font-extrabold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-text-muted">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
