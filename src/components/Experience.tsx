"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { HiBriefcase, HiAcademicCap, HiCalendar } from "react-icons/hi";

interface TimelineItem {
  title: string;
  subtitle: string;
  date: string;
  description: string[];
  type: "work" | "education";
  technologies?: string[];
}

const items: TimelineItem[] = [
  {
    title: "Full Stack Engineer",
    subtitle: "Software Company / Freelancing",
    date: "2024 - Present",
    type: "work",
    description: [
      "Designed and deployed responsive Next.js apps with Postgres & NestJS databases.",
      "Built multi-tenant SaaS dashboards, integrated secure Plaid APIs, and automated billing workflows.",
      "Configured robust RESTful API structures, reducing payload overhead by 20%.",
    ],
    technologies: ["Next.js", "NestJS", "PostgreSQL", "Tailwind CSS", "TypeScript"],
  },
  {
    title: "AI Automation & Workflow Developer",
    subtitle: "SaaS & Business Operations Automation",
    date: "2023 - Present",
    type: "work",
    description: [
      "Engineered automated n8n workflows linking CRMs, Slack, OpenAI, and internal REST APIs.",
      "Optimized client sales pipelines by orchestrating autonomous lead enrichment and automated emails.",
      "Programmed self-correcting AI scripts to handle structural mutations in API JSON returns.",
    ],
    technologies: ["n8n", "AI Automation", "API Integration", "Node.js", "JSON Parsing"],
  },
  {
    title: "Software Engineering Student",
    subtitle: "Superior University Lahore",
    date: "2021 - 2025",
    type: "education",
    description: [
      "Graduated with core training in software architectural designs, design patterns, and systems code quality.",
      "Maintained a focus on web application lifecycle, databases, and agile software development lifecycle.",
      "Built multiple web and mobile academic applications, securing top marks in final projects.",
    ],
    technologies: ["Software Engineering", "DBMS", "OOP", "Data Structures", "Agile Methodologies"],
  },
  {
    title: "Junior MERN Stack Developer",
    subtitle: "Web Development Studio",
    date: "2022 - 2023",
    type: "work",
    description: [
      "Coded responsive web templates using React.js and Tailwind CSS frameworks.",
      "Implemented state management with Redux Toolkit and set up user auth systems using JSON Web Tokens (JWT).",
      "Created MongoDB collections, indices, and Express endpoint routers for standard CRUD models.",
    ],
    technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "Redux"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });

  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[150px]" />

      <div ref={ref} className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 block">
            Timeline
          </span>
          <h2 className="section-title mb-4">
            Work & <span className="gradient-text">Education</span>
          </h2>
          <p className="section-subtitle mx-auto">
            A look into my professional milestones, career development, and academic history
          </p>
        </motion.div>

        {/* Timeline body */}
        <div className="relative">
          {/* Vertical central line */}
          <div className="timeline-line" />

          {/* Timeline items */}
          <div className="space-y-12">
            {items.map((item, i) => {
              const isEven = i % 2 === 0;

              return (
                <div key={i} className="relative flex flex-col md:flex-row items-center">
                  {/* Timeline Badge (Circle in center) */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ type: "spring", stiffness: 200, delay: i * 0.15 }}
                    className="absolute left-[20px] md:left-1/2 -translate-x-[11px] md:-translate-x-1/2 w-6 h-6 rounded-full bg-surface border-2 flex items-center justify-center z-20"
                    style={{
                      borderColor: item.type === "work" ? "var(--primary)" : "var(--secondary)",
                    }}
                  >
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{
                        backgroundColor: item.type === "work" ? "var(--primary)" : "var(--secondary)",
                      }}
                    />
                  </motion.div>

                  {/* Left Side (Even items get details left on desktop, odd items get date left) */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 text-left md:text-right hidden md:block">
                    {isEven ? (
                      <TimelineCard item={item} isInView={isInView} index={i} align="right" />
                    ) : (
                      <TimelineDate date={item.date} icon={item.type === "work"} align="right" />
                    )}
                  </div>

                  {/* Right Side (Odd items get details right on desktop, even items get date right) */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-12 text-left">
                    {!isEven ? (
                      <TimelineCard item={item} isInView={isInView} index={i} align="left" />
                    ) : (
                      <div className="hidden md:block">
                        <TimelineDate date={item.date} icon={item.type === "work"} align="left" />
                      </div>
                    )}

                    {/* Mobile fallback: Date shown inside details panel area */}
                    <div className="block md:hidden mb-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                        <HiCalendar /> {item.date}
                      </span>
                    </div>
                    <div className="block md:hidden">
                      <TimelineCard item={item} isInView={isInView} index={i} align="left" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({
  item,
  isInView,
  index,
  align,
}: {
  item: TimelineItem;
  isInView: boolean;
  index: number;
  align: "left" | "right";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: align === "left" ? 20 : -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass-card glass-card-hover p-6 relative overflow-hidden"
    >
      <div className="flex items-center gap-3 mb-3 justify-start md:justify-start">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
          style={{
            background:
              item.type === "work" ? "rgba(108, 99, 255, 0.1)" : "rgba(0, 212, 170, 0.1)",
            border: `1px solid ${
              item.type === "work" ? "rgba(108, 99, 255, 0.2)" : "rgba(0, 212, 170, 0.2)"
            }`,
          }}
        >
          {item.type === "work" ? (
            <HiBriefcase className="text-primary text-lg" />
          ) : (
            <HiAcademicCap className="text-secondary text-lg" />
          )}
        </div>
        <div className={align === "right" ? "md:text-right text-left" : "text-left"}>
          <h3 className="font-bold text-base sm:text-lg text-white leading-tight">
            {item.title}
          </h3>
          <p className="text-xs sm:text-sm text-text-muted">{item.subtitle}</p>
        </div>
      </div>

      <ul className="space-y-2 text-xs sm:text-sm text-text-muted leading-relaxed text-left list-disc list-inside mb-4">
        {item.description.map((desc, i) => (
          <li key={i} className="line-clamp-2 md:line-clamp-none">
            {desc}
          </li>
        ))}
      </ul>

      {item.technologies && (
        <div className="flex flex-wrap gap-1.5 justify-start">
          {item.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-semibold px-2 py-0.5 rounded bg-surface-lighter text-foreground/80 border border-border/40"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}

function TimelineDate({
  date,
  icon,
  align,
}: {
  date: string;
  icon: boolean;
  align: "left" | "right";
}) {
  return (
    <div
      className={`flex items-center gap-2 text-text-muted font-bold text-lg justify-start ${
        align === "right" ? "md:justify-end" : "md:justify-start"
      }`}
    >
      <HiCalendar
        style={{ color: icon ? "var(--primary-light)" : "var(--secondary)" }}
        className="text-xl"
      />
      <span>{date}</span>
    </div>
  );
}
