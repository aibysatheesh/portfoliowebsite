"use client";

import { motion } from "framer-motion";
import { Section } from "./ui/Section";
import { GlassCard } from "./ui/GlassCard";
import { Settings, Lightbulb, Link2, Monitor, Zap, Bot } from "lucide-react";

const SERVICES = [
  {
    title: "Automation Framework Development",
    description: "Custom-built, scalable test automation frameworks tailored to your tech stack and requirements.",
    icon: <Settings size={32} className="text-primary group-hover:scale-110 transition-transform duration-300" />,
  },
  {
    title: "QA Consulting",
    description: "Expert advice on QA processes, tool selection, and building a culture of quality.",
    icon: <Lightbulb size={32} className="text-secondary group-hover:scale-110 transition-transform duration-300" />,
  },
  {
    title: "API Testing",
    description: "Comprehensive REST/GraphQL API testing to ensure reliable data flow and security.",
    icon: <Link2 size={32} className="text-accent group-hover:scale-110 transition-transform duration-300" />,
  },
  {
    title: "Website Testing",
    description: "End-to-End UI testing across all modern browsers and devices for pixel-perfect experiences.",
    icon: <Monitor size={32} className="text-primary group-hover:scale-110 transition-transform duration-300" />,
  },
  {
    title: "Performance Testing",
    description: "Load, stress, and scalability testing to ensure your app handles high traffic seamlessly.",
    icon: <Zap size={32} className="text-secondary group-hover:scale-110 transition-transform duration-300" />,
  },
  {
    title: "AI Automation Consulting",
    description: "Integrating AI tools to auto-generate tests, analyze failures, and accelerate testing cycles.",
    icon: <Bot size={32} className="text-accent group-hover:scale-110 transition-transform duration-300" />,
  },
];

export const Services = () => {
  return (
    <Section id="services" className="bg-background relative">
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-secondary/10 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none" />

      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold font-sans text-white mb-4">
          My <span className="text-primary">Services</span>
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent rounded-full mx-auto" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {SERVICES.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <GlassCard hoverGlow className="p-8 h-full flex flex-col items-start group">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:bg-white/10 group-hover:border-primary/50 transition-colors shadow-lg">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-sans group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted leading-relaxed">
                {service.description}
              </p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
