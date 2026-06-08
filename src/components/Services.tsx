"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  HiCode,
  HiDeviceMobile,
  HiLightningBolt,
  HiDatabase,
  HiCog,
  HiGlobeAlt,
  HiChip,
} from "react-icons/hi";

const services = [
  {
    icon: HiCode,
    title: "Full Stack Development",
    description:
      "End-to-end web application development using modern tech stacks including MERN, Next.js, and NestJS for scalable, high-performance solutions.",
    gradient: "from-[#6c63ff] to-[#8b83ff]",
  },
  {
    icon: HiGlobeAlt,
    title: "Web Applications",
    description:
      "Custom web applications with responsive design, real-time features, authentication, payment integration, and modern UI/UX principles.",
    gradient: "from-[#00d4aa] to-[#00f5c4]",
  },
  {
    icon: HiDeviceMobile,
    title: "Mobile Applications",
    description:
      "Cross-platform mobile app development delivering native-like experiences on both iOS and Android platforms with smooth performance.",
    gradient: "from-[#ff6b9d] to-[#ff8fb3]",
  },
  {
    icon: HiChip,
    title: "AI Automation Solutions",
    description:
      "Intelligent automation solutions powered by AI to streamline workflows, reduce manual tasks, and boost business productivity.",
    gradient: "from-[#f59e0b] to-[#fbbf24]",
  },
  {
    icon: HiCog,
    title: "Business Automation",
    description:
      "Custom n8n workflows, process automation, and integration solutions to automate repetitive tasks and improve operational efficiency.",
    gradient: "from-[#8b5cf6] to-[#a78bfa]",
  },
  {
    icon: HiLightningBolt,
    title: "API Development",
    description:
      "RESTful and GraphQL API design and development with proper authentication, rate limiting, documentation, and best practices.",
    gradient: "from-[#06b6d4] to-[#22d3ee]",
  },
  {
    icon: HiDatabase,
    title: "Database Architecture",
    description:
      "Expert database design with PostgreSQL and MongoDB, including schema optimization, indexing strategies, and data modeling.",
    gradient: "from-[#ec4899] to-[#f472b6]",
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });

  return (
    <section id="services" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[150px]" />

      <div ref={ref} className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 block">
            Services
          </span>
          <h2 className="section-title mb-4">
            What I <span className="gradient-text">Offer</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              className="glass-card glass-card-hover p-7 group cursor-default relative overflow-hidden"
            >
              {/* Gradient accent on hover */}
              <div
                className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
              >
                <service.icon className="text-2xl text-white" />
              </div>

              <h3 className="text-lg font-bold mb-3 text-foreground group-hover:text-white transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
