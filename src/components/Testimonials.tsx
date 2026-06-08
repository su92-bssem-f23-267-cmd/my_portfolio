"use client";

import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { HiChevronLeft, HiChevronRight, HiStar } from "react-icons/hi";
import { FaQuoteLeft } from "react-icons/fa";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  feedback: string;
  stars: number;
  avatar: string; // Gradient color or initials for a premium avatar
}

const testimonials: Testimonial[] = [
  {
    name: "Alex Johnson",
    role: "CEO & Founder",
    company: "SaaSify Inc.",
    feedback:
      "Rizwan transformed our website load times completely. He migrated our dashboard to Next.js and optimized our database. Outstanding developer to work with!",
    stars: 5,
    avatar: "linear-gradient(135deg, #6c63ff 0%, #3b82f6 100%)",
  },
  {
    name: "Sarah Miller",
    role: "Director of Product",
    company: "Aura Automations",
    feedback:
      "The n8n automation workflows designed by Rizwan automated our lead generation workflow entirely. Saved us over 30 hours of work every week. Brilliant design implementation!",
    stars: 5,
    avatar: "linear-gradient(135deg, #00d4aa 0%, #3b82f6 100%)",
  },
  {
    name: "David Chen",
    role: "Operations Manager",
    company: "Apex Global",
    feedback:
      "Rizwan delivered a premium cross-platform React Native app in record time. Clean interfaces, quick response rates, and excellent engineering practices throughout the project.",
    stars: 5,
    avatar: "linear-gradient(135deg, #ff6b9d 0%, #6c63ff 100%)",
  },
  {
    name: "Emily Watson",
    role: "Founder",
    company: "Bloom Creative",
    feedback:
      "Highly skilled developer. The portfolio Rizwan created for us exceeded all design expectations. Glassmorphism cards look stunning and it is extremely fast and smooth.",
    stars: 5,
    avatar: "linear-gradient(135deg, #f59e0b 0%, #ff6b9d 100%)",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  // Autoplay effect
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />

      <div ref={ref} className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="section-title mb-4">
            Client <span className="gradient-text">Feedback</span>
          </h2>
          <p className="section-subtitle mx-auto">
            What clients say about our automation workflows, SaaS engineering, and app performance
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="glass-card p-8 sm:p-12 relative flex flex-col md:flex-row items-center gap-8 md:gap-12"
            >
              {/* Quote Mark */}
              <FaQuoteLeft className="absolute top-8 left-8 text-primary/10 text-6xl pointer-events-none" />

              {/* Client Avatar Graphic */}
              <div className="relative shrink-0">
                <div
                  className="w-24 h-24 rounded-full flex items-center justify-center text-white font-extrabold text-2xl shadow-xl"
                  style={{ background: testimonials[current].avatar }}
                >
                  {testimonials[current].name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-surface-light border border-border flex items-center justify-center">
                  <HiStar className="text-yellow-400 text-sm" />
                </div>
              </div>

              {/* Feedback Content */}
              <div className="flex-grow text-center md:text-left">
                {/* Rating stars */}
                <div className="flex justify-center md:justify-start gap-1 mb-4">
                  {[...Array(testimonials[current].stars)].map((_, i) => (
                    <HiStar key={i} className="text-yellow-400 text-lg" />
                  ))}
                </div>

                <p className="text-foreground/90 text-sm sm:text-base leading-relaxed mb-6 italic">
                  &ldquo;{testimonials[current].feedback}&rdquo;
                </p>

                <div>
                  <h4 className="font-extrabold text-lg text-white">
                    {testimonials[current].name}
                  </h4>
                  <p className="text-xs sm:text-sm text-text-muted">
                    {testimonials[current].role} &bull;{" "}
                    <span className="text-primary-light font-semibold">
                      {testimonials[current].company}
                    </span>
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              onClick={prevSlide}
              className="w-12 h-12 rounded-xl flex items-center justify-center border border-border bg-surface-light hover:border-primary/40 hover:text-white transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Previous Testimonial"
            >
              <HiChevronLeft size={24} />
            </motion.button>
            
            {/* Slide Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    current === i ? "w-6 bg-primary" : "bg-text-muted/30"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <motion.button
              onClick={nextSlide}
              className="w-12 h-12 rounded-xl flex items-center justify-center border border-border bg-surface-light hover:border-primary/40 hover:text-white transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Next Testimonial"
            >
              <HiChevronRight size={24} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
