"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiMongodb,
  SiPostgresql,
  SiTypescript,
  SiExpress,
  SiNestjs,
  SiGit,
  SiGithub,
  SiTailwindcss,
  SiDocker,
} from "react-icons/si";
import { FaMobileAlt, FaRobot, FaCogs } from "react-icons/fa";

interface Skill {
  name: string;
  icon: React.ElementType;
  level: number;
  color: string;
  category: string;
}

const skills: Skill[] = [
  { name: "React.js", icon: SiReact, level: 95, color: "#61DAFB", category: "Frontend" },
  { name: "Next.js", icon: SiNextdotjs, level: 92, color: "#ffffff", category: "Frontend" },
  { name: "TypeScript", icon: SiTypescript, level: 90, color: "#3178C6", category: "Frontend" },
  { name: "Tailwind CSS", icon: SiTailwindcss, level: 93, color: "#06B6D4", category: "Frontend" },
  { name: "Node.js", icon: SiNodedotjs, level: 90, color: "#339933", category: "Backend" },
  { name: "NestJS", icon: SiNestjs, level: 85, color: "#E0234E", category: "Backend" },
  { name: "Express.js", icon: SiExpress, level: 90, color: "#ffffff", category: "Backend" },
  { name: "MongoDB", icon: SiMongodb, level: 88, color: "#47A248", category: "Backend" },
  { name: "PostgreSQL", icon: SiPostgresql, level: 85, color: "#4169E1", category: "Backend" },
  { name: "Mobile Dev", icon: FaMobileAlt, level: 82, color: "#6c63ff", category: "Other" },
  { name: "AI Automation", icon: FaRobot, level: 80, color: "#00d4aa", category: "Other" },
  { name: "n8n Workflows", icon: FaCogs, level: 85, color: "#FF6D5A", category: "Other" },
  { name: "REST APIs", icon: SiNodedotjs, level: 92, color: "#339933", category: "Backend" },
  { name: "Git", icon: SiGit, level: 90, color: "#F05032", category: "Other" },
  { name: "GitHub", icon: SiGithub, level: 90, color: "#ffffff", category: "Other" },
  { name: "Docker", icon: SiDocker, level: 78, color: "#2496ED", category: "Other" },
];

const categories = ["All", "Frontend", "Backend", "Other"];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[200px]" />

      <div ref={ref} className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 block">
            My Skills
          </span>
          <h2 className="section-title mb-4">
            Technical <span className="gradient-text">Expertise</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Technologies and tools I use to bring products to life
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-primary/20 text-white border border-primary/30"
                  : "bg-surface-light/50 text-text-muted border border-border hover:text-foreground hover:border-primary/20"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {filteredSkills.map((skill, i) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
              className="glass-card glass-card-hover p-5 group cursor-default"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="skill-icon-wrapper group-hover:scale-110 transition-transform duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${skill.color}15, ${skill.color}08)`,
                    borderColor: `${skill.color}25`,
                  }}
                >
                  <skill.icon style={{ color: skill.color }} className="text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm">{skill.name}</h3>
                  <span className="text-xs text-text-muted">{skill.category}</span>
                </div>
                <span className="ml-auto text-sm font-bold text-primary">
                  {skill.level}%
                </span>
              </div>
              <div className="progress-bar">
                <motion.div
                  className="progress-fill"
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1.5, delay: 0.3 + i * 0.05, ease: "easeOut" }}
                  style={{
                    background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
