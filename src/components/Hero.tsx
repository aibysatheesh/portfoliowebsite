"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Hero3D } from "./Hero3D";
import { Button } from "./ui/Button";
import { GlassCard } from "./ui/GlassCard";
import { Download, Terminal, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const ROLES = [
  "QA Automation Engineer",
  "Playwright Expert",
  "AI Enthusiast",
  "Tech Content Creator",
];

const ICONS = [
  { name: "Playwright", x: "10%", y: "20%", delay: 0 },
  { name: "TypeScript", x: "80%", y: "15%", delay: 0.5 },
  { name: "JavaScript", x: "20%", y: "70%", delay: 1 },
  { name: "GitHub", x: "75%", y: "80%", delay: 1.5 },
  { name: "VS Code", x: "85%", y: "50%", delay: 2 },
  { name: "Jenkins", x: "5%", y: "45%", delay: 2.5 },
  { name: "API", x: "50%", y: "10%", delay: 3 },
  { name: "AI", x: "50%", y: "85%", delay: 3.5 },
];

export const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <Hero3D />

      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col justify-center space-y-8"
        >
          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-mono text-primary font-medium">
              Hi, I'm
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold font-sans tracking-tight text-white leading-tight">
              Satheesh Siva
            </h1>
            
            <div className="h-12 flex items-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-2xl md:text-3xl font-medium text-gradient block"
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <p className="text-lg md:text-xl text-muted max-w-xl leading-relaxed">
            I build scalable automation frameworks, modern testing solutions, and AI-powered workflows to deliver reliable, high-quality software.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button variant="primary" size="lg">
              <Terminal size={20} />
              View Projects
            </Button>
            <Button variant="secondary" size="lg">
              <Download size={20} />
              Download Resume
            </Button>
            <Button variant="ghost" size="lg">
              <Mail size={20} />
              Contact Me
            </Button>
          </div>
        </motion.div>

        {/* Right Content - Premium Illustration & Icons */}
        <div className="relative h-[500px] hidden lg:block">
          {/* Floating Icons */}
          {ICONS.map((icon, i) => (
            <motion.div
              key={icon.name}
              className="absolute z-20"
              style={{ left: icon.x, top: icon.y }}
              animate={{
                y: [0, -15, 0],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                delay: icon.delay,
                ease: "easeInOut",
              }}
            >
              <div className="glass-card px-4 py-2 text-sm font-mono text-white/90 shadow-lg border-white/20 whitespace-nowrap">
                {icon.name}
              </div>
            </motion.div>
          ))}

          {/* Central Glass Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 w-80 h-96"
          >
            <GlassCard
              hoverGlow
              className="w-full h-full flex items-center justify-center neon-glow border-white/20"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20" />
              <div className="relative z-10 flex flex-col items-center gap-6 p-8 text-center">
                <div className="w-32 h-32 rounded-full border-2 border-primary/50 overflow-hidden relative shadow-[0_0_20px_rgba(79,70,229,0.3)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary animate-pulse opacity-50" />
                  {/* Avatar Placeholder */}
                  <div className="w-full h-full bg-background flex items-center justify-center text-4xl font-bold font-sans text-white/50">
                    SS
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Automate Everything</h3>
                  <p className="text-sm font-mono text-muted">100% Test Coverage</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
