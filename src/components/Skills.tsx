"use client";

import { motion } from "framer-motion";
import { Section } from "./ui/Section";
import { GlassCard } from "./ui/GlassCard";

const SKILL_CATEGORIES = [
  {
    title: "Automation",
    skills: [
      { name: "Playwright", level: 95 },
      { name: "Selenium", level: 85 },
      { name: "Cypress", level: 80 },
    ],
  },
  {
    title: "Programming",
    skills: [
      { name: "TypeScript", level: 90 },
      { name: "JavaScript", level: 95 },
      { name: "Python", level: 75 },
      { name: "Java", level: 70 },
    ],
  },
  {
    title: "Testing",
    skills: [
      { name: "UI", level: 95 },
      { name: "API", level: 90 },
      { name: "Smoke", level: 100 },
      { name: "Regression", level: 100 },
      { name: "Functional", level: 95 },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 95 },
      { name: "Jenkins", level: 85 },
      { name: "Jira", level: 90 },
      { name: "VS Code", level: 100 },
      { name: "Postman", level: 95 },
    ],
  },
  {
    title: "Artificial Intelligence",
    skills: [
      { name: "ChatGPT", level: 95 },
      { name: "Claude", level: 90 },
      { name: "Gemini", level: 85 },
      { name: "GitHub Copilot", level: 95 },
      { name: "AI Automation", level: 80 },
    ],
  },
];

export const Skills = () => {
  return (
    <Section id="skills" className="bg-background relative">
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-secondary/10 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none" />

      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold font-sans text-white mb-4">
          Technical <span className="text-primary">Skills</span>
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent rounded-full mx-auto" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SKILL_CATEGORIES.map((category, categoryIdx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: categoryIdx * 0.1 }}
          >
            <GlassCard hoverGlow className="p-8 h-full">
              <h3 className="text-xl font-bold text-white mb-6 font-sans">
                {category.title}
              </h3>
              <div className="space-y-6">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="group relative">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-muted group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-sm font-mono text-primary/80 group-hover:text-primary transition-colors">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 w-full bg-glass-border rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + categoryIdx * 0.1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-primary to-accent relative"
                      >
                        {/* Glow effect on the progress bar */}
                        <div className="absolute top-0 right-0 bottom-0 w-4 bg-white/30 blur-[2px]" />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
