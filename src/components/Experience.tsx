"use client";

import { motion } from "framer-motion";
import { Section } from "./ui/Section";
import { GlassCard } from "./ui/GlassCard";
import { Briefcase, CheckCircle } from "lucide-react";

const EXPERIENCES = [
  {
    position: "QA Automation Engineer",
    duration: "2+ Years",
    company: "Current Role",
    responsibilities: [
      "Built Playwright Automation Frameworks",
      "Page Object Model Architecture",
      "Cross Browser Testing",
      "Regression Automation",
      "API Testing",
      "CI/CD Integration",
      "Performance Optimization",
      "Agile Development",
      "Defect Tracking",
      "Automation Maintenance",
    ],
  },
];

export const Experience = () => {
  return (
    <Section id="experience" className="bg-background relative">
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none" />

      <div className="text-center mb-20">
        <h2 className="text-3xl md:text-5xl font-bold font-sans text-white mb-4">
          Professional <span className="text-primary">Experience</span>
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent rounded-full mx-auto" />
      </div>

      <div className="max-w-4xl mx-auto relative">
        {/* Timeline Line */}
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent transform md:-translate-x-1/2" />

        {EXPERIENCES.map((exp, index) => (
          <div
            key={exp.position}
            className="relative flex flex-col md:flex-row items-center w-full mb-12"
          >
            {/* Timeline Dot */}
            <div className="absolute left-[-8px] md:left-1/2 md:-ml-[20px] top-8 w-10 h-10 rounded-full bg-background border-2 border-primary z-10 flex items-center justify-center shadow-[0_0_15px_rgba(79,70,229,0.5)]">
              <Briefcase size={16} className="text-primary" />
            </div>

            {/* Content Card */}
            <motion.div
              initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
              className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16 md:ml-auto text-left"
              }`}
            >
              <GlassCard className="p-8 hoverGlow relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <h3 className="text-2xl font-bold text-white mb-2 font-sans">{exp.position}</h3>
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2 mb-6">
                  <span className="text-primary font-medium">{exp.company}</span>
                  <span className="text-sm font-mono text-muted bg-white/5 px-3 py-1 rounded-full border border-white/10">
                    {exp.duration}
                  </span>
                </div>

                <ul className="space-y-3">
                  {exp.responsibilities.map((resp, i) => (
                    <li
                      key={i}
                      className={`flex items-start gap-3 text-muted/90 text-sm ${
                        index % 2 === 0 ? "md:flex-row-reverse" : "flex-row"
                      }`}
                    >
                      <CheckCircle size={16} className="text-accent mt-0.5 shrink-0" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          </div>
        ))}
      </div>
    </Section>
  );
};
