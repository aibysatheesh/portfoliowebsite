"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import { Section } from "./ui/Section";
import { GlassCard } from "./ui/GlassCard";
import { CheckCircle2 } from "lucide-react";

interface CountUpProps {
  end: number;
  suffix?: string;
  duration?: number;
}

const CountUp = ({ end, suffix = "", duration = 2 }: CountUpProps) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="text-4xl font-bold font-sans text-white">
      {count}
      {suffix}
    </span>
  );
};

const STATS = [
  { label: "Years Experience", value: 2, suffix: "+" },
  { label: "Automation Scripts", value: 50, suffix: "+" },
  { label: "Test Cases", value: 100, suffix: "+" },
  { label: "Projects", value: 20, suffix: "+" },
];

const SKILLS = [
  "Playwright",
  "TypeScript",
  "JavaScript",
  "API Testing",
  "CI/CD",
  "AI Tools",
  "Problem Solving",
];

export const About = () => {
  return (
    <Section id="about" className="bg-background relative">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full mix-blend-screen filter blur-[120px] pointer-events-none" />
      
      <div className="mb-16">
        <h2 className="text-3xl md:text-5xl font-bold font-sans text-white mb-4">
          About <span className="text-primary">Me</span>
        </h2>
        <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        {/* Left: Professional About */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6 text-lg text-muted/90 leading-relaxed font-sans"
        >
          <p>
            I am a passionate QA Automation Engineer who thrives at the intersection of quality assurance and software development. My goal is to ensure software not only works but provides a flawless user experience.
          </p>
          <p>
            With expertise in <span className="text-white font-medium">Playwright, TypeScript, and modern CI/CD pipelines</span>, I specialize in building robust, self-healing automation frameworks that reduce manual effort and accelerate release cycles.
          </p>
          <p>
            I am deeply fascinated by Artificial Intelligence and actively integrate AI tools to optimize testing workflows, generate test data, and predict potential points of failure.
          </p>

          <div className="pt-6">
            <h3 className="text-white font-semibold mb-4 text-xl">Core Competencies</h3>
            <div className="flex flex-wrap gap-3">
              {SKILLS.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="flex items-center gap-2 bg-glass border border-glass-border px-4 py-2 rounded-full text-sm font-medium text-white hover:border-primary/50 hover:bg-primary/10 transition-colors"
                >
                  <CheckCircle2 size={16} className="text-primary" />
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right: Animated Statistics */}
        <div className="grid grid-cols-2 gap-6">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <GlassCard className="p-8 text-center h-full flex flex-col justify-center gap-2 hover:-translate-y-2 transition-transform duration-300">
                <CountUp end={stat.value} suffix={stat.suffix} />
                <p className="text-sm font-mono text-muted uppercase tracking-wider">
                  {stat.label}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
