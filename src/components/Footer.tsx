"use client";

import { motion } from "framer-motion";
import { ArrowUp, Mail } from "lucide-react";
import { FaLinkedin, FaGithub, FaYoutube } from "react-icons/fa";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background relative border-t border-white/10 pt-16 pb-8 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand & Bio */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold font-sans tracking-tighter text-white">
              Satheesh<span className="text-primary">.</span>Siva
            </h2>
            <p className="text-muted/80 text-sm max-w-xs leading-relaxed">
              Building scalable automation frameworks, modern testing solutions, and AI-powered workflows.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:mx-auto">
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {["Home", "About", "Skills", "Experience", "Projects", "Services"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-muted/80 hover:text-primary transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="md:ml-auto">
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex gap-4">
              <SocialIcon href="#" icon={<FaLinkedin size={18} />} />
              <SocialIcon href="#" icon={<FaGithub size={18} />} />
              <SocialIcon href="#" icon={<FaYoutube size={18} />} />
              <SocialIcon href="mailto:hello@satheeshsiva.com" icon={<Mail size={18} />} />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
          <p className="text-muted/60 text-sm mb-4 md:mb-0">
            &copy; {currentYear} Satheesh Siva. All rights reserved.
          </p>

          <motion.button
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-white hover:bg-primary/20 hover:border-primary/50 transition-colors shadow-lg"
            aria-label="Back to Top"
          >
            <ArrowUp size={20} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted hover:text-white hover:bg-primary/50 transition-colors border border-transparent hover:border-primary/50"
  >
    {icon}
  </a>
);
