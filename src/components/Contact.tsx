"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{ success: boolean; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage(null);

    // Mock API Submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitMessage({
        success: true,
        text: "Thank you! Your message has been sent successfully.",
      });
      setFormState({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[150px]" />

      <div ref={ref} className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 block">
            Contact Me
          </span>
          <h2 className="section-title mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Let&apos;s collaborate on your next Next.js site, mobile app development, or custom AI automation setups
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Left: Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 space-y-4"
          >
            {/* Mail Card */}
            <div className="glass-card glass-card-hover p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <FaEnvelope className="text-primary text-xl" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Email</h4>
                <a
                  href="mailto:muhammadrizwan@example.com"
                  className="text-sm text-text-muted hover:text-primary transition-colors"
                >
                  muhammadrizwan@example.com
                </a>
                <p className="text-xs text-text-muted/60 mt-1">Direct inquiries anytime</p>
              </div>
            </div>

            {/* WhatsApp Card */}
            <div className="glass-card glass-card-hover p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center shrink-0">
                <FaWhatsapp className="text-secondary text-xl" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">WhatsApp</h4>
                <a
                  href="https://wa.me/923095693653"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-muted hover:text-secondary transition-colors"
                >
                  +92 309 5693653
                </a>
                <p className="text-xs text-text-muted/60 mt-1">Available for quick calls</p>
              </div>
            </div>

            {/* Location Card */}
            <div className="glass-card glass-card-hover p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                <FaMapMarkerAlt className="text-accent text-xl" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Location</h4>
                <p className="text-sm text-text-muted">Lahore, Pakistan</p>
                <p className="text-xs text-text-muted/60 mt-1">Open to remote contracts</p>
              </div>
            </div>

            {/* Social Grid */}
            <div className="glass-card p-6">
              <h4 className="font-bold text-white mb-4 text-center">Follow & Connect</h4>
              <div className="flex items-center justify-center gap-4">
                {[
                  { icon: FaGithub, href: "https://github.com", label: "GitHub" },
                  { icon: FaLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
                  { icon: FaWhatsapp, href: "https://wa.me/923095693653", label: "WhatsApp" },
                ].map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-11 h-11 rounded-lg flex items-center justify-center border border-border bg-surface-lighter text-text-muted hover:text-white hover:border-primary/40 transition-all"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Glassmorphism Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-white">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-surface-lighter border border-border focus:border-primary/60 rounded-xl px-4 py-3 text-sm text-white placeholder-text-muted/40 outline-none transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-white">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full bg-surface-lighter border border-border focus:border-primary/60 rounded-xl px-4 py-3 text-sm text-white placeholder-text-muted/40 outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-semibold text-white">
                  Subject
                  </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder="Project Collaboration"
                  className="w-full bg-surface-lighter border border-border focus:border-primary/60 rounded-xl px-4 py-3 text-sm text-white placeholder-text-muted/40 outline-none transition-colors"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-white">
                  Message Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Hey, let's build something awesome..."
                  className="w-full bg-surface-lighter border border-border focus:border-primary/60 rounded-xl px-4 py-3 text-sm text-white placeholder-text-muted/40 outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary font-bold tracking-wide py-3 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
              </motion.button>

              {/* Message Banner */}
              {submitMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-xl text-center text-sm font-semibold border ${
                    submitMessage.success
                      ? "bg-secondary/10 border-secondary/30 text-secondary"
                      : "bg-red-500/10 border-red-500/30 text-red-400"
                  }`}
                >
                  {submitMessage.text}
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
