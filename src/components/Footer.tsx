"use client";

import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative z-10 bg-[rgba(5,5,16,0.95)] border-t border-[rgba(108,99,255,0.1)] py-12 pb-24 lg:pb-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
        {/* Logo and Tagline */}
        <div>
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "#home")}
            className="text-2xl font-bold tracking-tight inline-block mb-2 hover:scale-105 transition-transform"
          >
            <span className="gradient-text">MR</span>
            <span className="text-white">.</span>
          </a>
          <p className="text-text-muted text-xs sm:text-sm">
            Premium Engineering & AI Automations.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-6">
          {[
            { name: "Home", href: "#home" },
            { name: "About", href: "#about" },
            { name: "Skills", href: "#skills" },
            { name: "Services", href: "#services" },
            { name: "Projects", href: "#projects" },
            { name: "Experience", href: "#experience" },
          ].map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-xs sm:text-sm text-text-muted hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Social & Legal */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex gap-4">
            {[
              { icon: FaGithub, href: "https://github.com", label: "GitHub" },
              { icon: FaLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
              { icon: FaWhatsapp, href: "https://wa.me/923095693653", label: "WhatsApp" },
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-text-muted hover:text-white transition-colors"
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>
          <p className="text-[10px] sm:text-xs text-text-muted/50">
            &copy; {currentYear} Muhammad Rizwan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
