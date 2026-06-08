"use client";

import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

interface Project {
  title: string;
  description: string;
  image: string; // We will use CSS/gradients for premium project placeholders or abstract representations
  tags: string[];
  category: "Full Stack" | "Next.js / React" | "AI & n8n" | "Mobile";
  liveUrl?: string;
  githubUrl?: string;
  accentColor: string;
}

const projects: Project[] = [
  {
    title: "AI-Powered CRM & SaaS Platform",
    description:
      "A next-generation customer relationship management platform featuring AI email generation, lead scoring, and automated n8n workflow integration.",
    image: "linear-gradient(135deg, #6c63ff 0%, #3b82f6 100%)",
    tags: ["Next.js", "NestJS", "PostgreSQL", "n8n", "OpenAI"],
    category: "Full Stack",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    accentColor: "rgba(108, 99, 255, 0.4)",
  },
  {
    title: "EcoSmart Mobile App",
    description:
      "Cross-platform React Native app for smart energy tracking. Displays real-time device stats, automated energy saving rules, and custom push notifications.",
    image: "linear-gradient(135deg, #00d4aa 0%, #3b82f6 100%)",
    tags: ["React Native", "TypeScript", "Node.js", "MongoDB", "Expo"],
    category: "Mobile",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    accentColor: "rgba(0, 212, 170, 0.4)",
  },
  {
    title: "Autonomous Lead Gen Workflow",
    description:
      "Complex n8n workflow system that scrapes leads, enriches data via Apollo API, filters through GPT-4, and schedules emails automatically.",
    image: "linear-gradient(135deg, #ff6b9d 0%, #6c63ff 100%)",
    tags: ["n8n", "AI Automation", "APIs", "PostgreSQL", "Node.js"],
    category: "AI & n8n",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    accentColor: "rgba(255, 107, 157, 0.4)",
  },
  {
    title: "Collaborative Design Workspace",
    description:
      "A real-time whiteboard tool with live cursor sharing, customizable canvas elements, document sharing, and immediate team chat.",
    image: "linear-gradient(135deg, #f59e0b 0%, #ff6b9d 100%)",
    tags: ["React.js", "Socket.io", "Tailwind CSS", "Express.js", "MongoDB"],
    category: "Next.js / React",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    accentColor: "rgba(245, 158, 11, 0.4)",
  },
  {
    title: "Fintech Dashboard & Analytics",
    description:
      "Premium financial monitoring dashboard with interactive charts, multi-currency support, PDF report generation, and secure Plaid integration.",
    image: "linear-gradient(135deg, #8b5cf6 0%, #00d4aa 100%)",
    tags: ["Next.js", "Tailwind CSS", "ChartJS", "PostgreSQL", "Plaid API"],
    category: "Next.js / React",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    accentColor: "rgba(139, 92, 246, 0.4)",
  },
  {
    title: "Automated Content Pipeline",
    description:
      "Enterprise AI workflow setup using n8n and Make.com to monitor blog RSS feeds, summarize articles with Gemini, translate, and post to social media.",
    image: "linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)",
    tags: ["n8n", "Make.com", "AI API", "RSS Feeds", "LinkedIn API"],
    category: "AI & n8n",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    accentColor: "rgba(6, 182, 212, 0.4)",
  },
];

const categories = ["All", "Full Stack", "Next.js / React", "AI & n8n", "Mobile"];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[180px]" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-[180px]" />

      <div ref={ref} className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 block">
            Portfolio
          </span>
          <h2 className="section-title mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle mx-auto">
            A showcase of my recent work, automation workflows, and software solutions
          </p>
        </motion.div>

        {/* Categories Tab */}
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
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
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

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, y: 40 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="glass-card glass-card-hover flex flex-col h-full overflow-hidden group"
              >
                {/* Visual Project Thumbnail - Gradient background with glass panel overlay */}
                <div
                  className="h-48 relative overflow-hidden flex items-center justify-center transition-all duration-500 group-hover:scale-105"
                  style={{ background: project.image }}
                >
                  {/* Floating abstract code lines for high-end tech feel */}
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-all duration-500 group-hover:bg-black/25" />
                  
                  {/* Glass title card */}
                  <div className="relative z-10 px-6 py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-center max-w-[80%] shadow-lg">
                    <span className="text-xs uppercase font-semibold text-white/80 tracking-widest block mb-1">
                      {project.category}
                    </span>
                    <h4 className="text-white font-extrabold text-sm sm:text-base line-clamp-1">
                      {project.title}
                    </h4>
                  </div>

                  {/* Highlight Glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, ${project.accentColor} 0%, transparent 70%)`,
                    }}
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-md bg-surface-lighter text-text-muted border border-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary-light transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed mb-6 flex-grow line-clamp-3">
                    {project.description}
                  </p>

                  {/* Actions */}
                  <div className="flex items-center gap-4 mt-auto border-t border-border/50 pt-4">
                    {project.githubUrl && (
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs font-semibold text-text-muted hover:text-white transition-colors duration-300"
                        whileHover={{ x: 3 }}
                      >
                        <FaGithub className="text-base" /> GitHub
                      </motion.a>
                    )}
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs font-semibold text-primary-light hover:text-white transition-colors duration-300 ml-auto"
                        whileHover={{ x: 3 }}
                      >
                        Live Demo <FaExternalLinkAlt className="text-xs" />
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
