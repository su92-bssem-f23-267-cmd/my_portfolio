"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  HiHome,
  HiUser,
  HiLightningBolt,
  HiViewGrid,
  HiBriefcase,
  HiMail,
} from "react-icons/hi";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

// Bottom bar items with icons for mobile app-like navigation
const bottomNavItems = [
  { name: "Home", href: "#home", icon: HiHome },
  { name: "About", href: "#about", icon: HiUser },
  { name: "Projects", href: "#projects", icon: HiViewGrid },
  { name: "Experience", href: "#experience", icon: HiBriefcase },
  { name: "Services", href: "#services", icon: HiLightningBolt },
  { name: "Contact", href: "#contact", icon: HiMail },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navLinks.map((link) => link.href.slice(1));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* ─── Top Navigation Bar (Desktop + Mobile top logo) ─── */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 bg-[rgba(5,5,16,0.85)] backdrop-blur-xl border-b border-[rgba(108,99,255,0.1)]"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleClick("#home");
            }}
            className="relative group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-2xl font-bold tracking-tight">
              <span className="gradient-text">MR</span>
              <span className="text-foreground/60">.</span>
            </span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300" />
          </motion.a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(link.href);
                }}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                  activeSection === link.href.slice(1)
                    ? "text-white"
                    : "text-text-muted hover:text-foreground"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {activeSection === link.href.slice(1) && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/20 to-secondary/10 border border-primary/20"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </motion.a>
            ))}
          </div>

          {/* Desktop CTA Button */}
          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleClick("#contact");
            }}
            className="hidden lg:block btn-primary text-sm !py-2.5 !px-5"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Let&apos;s Talk</span>
          </motion.a>
        </div>
      </motion.nav>

      {/* ─── Mobile Bottom App Navigation Bar ─── */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
        className="fixed bottom-0 left-0 right-0 z-50 lg:hidden"
      >
        {/* Glassmorphism background container */}
        <div className="mx-2 mb-2 rounded-2xl bg-[rgba(5,5,16,0.88)] backdrop-blur-2xl border border-[rgba(108,99,255,0.15)] shadow-[0_-4px_30px_rgba(0,0,0,0.4)]">
          <div className="flex items-center justify-around px-1 py-1.5">
            {bottomNavItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleClick(item.href);
                  }}
                  className="relative flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all duration-300 min-w-[52px]"
                  whileTap={{ scale: 0.85 }}
                  aria-label={item.name}
                >
                  {/* Active indicator background */}
                  {isActive && (
                    <motion.div
                      layoutId="mobileActiveNav"
                      className="absolute inset-0 rounded-xl bg-gradient-to-b from-primary/20 to-primary/5 border border-primary/20"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}

                  {/* Icon */}
                  <item.icon
                    className={`relative z-10 text-[20px] transition-all duration-300 ${
                      isActive
                        ? "text-primary-light drop-shadow-[0_0_6px_rgba(108,99,255,0.5)]"
                        : "text-text-muted"
                    }`}
                  />

                  {/* Label */}
                  <span
                    className={`relative z-10 text-[9px] font-semibold mt-0.5 transition-all duration-300 ${
                      isActive ? "text-primary-light" : "text-text-muted/70"
                    }`}
                  >
                    {item.name}
                  </span>

                  {/* Active dot indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="mobileActiveDot"
                      className="absolute -top-0.5 w-1 h-1 rounded-full bg-primary shadow-[0_0_6px_rgba(108,99,255,0.8)]"
                      transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
                    />
                  )}
                </motion.a>
              );
            })}
          </div>
        </div>
      </motion.div>
    </>
  );
}
