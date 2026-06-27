"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Section } from "./ui/Section";
import { ExternalLink, Terminal } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Button } from "./ui/Button";
import { GlassCard } from "./ui/GlassCard";

const PROJECTS = [
  {
    title: "Playwright Automation Framework",
    description: "Scalable Enterprise E2E Automation Framework with Page Object Model.",
    tech: ["Playwright", "TypeScript"],
    icon: <Terminal size={48} className="text-primary opacity-50 group-hover:opacity-100 transition-opacity" />,
  },
  {
    title: "AI Self-Healing Automation",
    description: "AI Powered Smart Locator Healing to automatically fix broken tests.",
    tech: ["AI", "Playwright"],
    icon: <Terminal size={48} className="text-secondary opacity-50 group-hover:opacity-100 transition-opacity" />,
  },
  {
    title: "API Automation Suite",
    description: "REST API Testing Framework with data-driven approach and reporting.",
    tech: ["Playwright", "Postman"],
    icon: <Terminal size={48} className="text-accent opacity-50 group-hover:opacity-100 transition-opacity" />,
  },
  {
    title: "CI/CD Test Pipeline",
    description: "Fully Automated Testing Pipeline running on every PR and Merge.",
    tech: ["GitHub Actions", "Jenkins"],
    icon: <Terminal size={48} className="text-primary opacity-50 group-hover:opacity-100 transition-opacity" />,
  },
];

const TiltCard = ({ project, index }: { project: typeof PROJECTS[0]; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="perspective-1000"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateY, rotateX, transformStyle: "preserve-3d" }}
        className="w-full h-full relative z-10 group"
      >
        <GlassCard className="p-8 h-full flex flex-col hoverGlow border-white/10 group-hover:border-primary/50 transition-colors">
          <div
            style={{ transform: "translateZ(50px)" }}
            className="w-full h-48 bg-gradient-to-br from-white/5 to-white/10 rounded-xl mb-6 flex items-center justify-center border border-white/5 group-hover:bg-white/10 transition-colors"
          >
            {project.icon}
          </div>
          
          <div style={{ transform: "translateZ(30px)" }}>
            <h3 className="text-xl font-bold text-white mb-2 font-sans line-clamp-1">{project.title}</h3>
            <p className="text-muted text-sm mb-6 line-clamp-2">{project.description}</p>
          </div>

          <div style={{ transform: "translateZ(20px)" }} className="flex flex-wrap gap-2 mb-8">
            {project.tech.map((t) => (
              <span key={t} className="text-xs font-mono font-medium px-2 py-1 bg-white/5 border border-white/10 rounded-md text-primary/80">
                {t}
              </span>
            ))}
          </div>

          <div style={{ transform: "translateZ(40px)" }} className="mt-auto flex items-center gap-4">
            <Button variant="ghost" size="sm" className="flex-1 border-white/20 hover:bg-primary/20 hover:border-primary/50 text-white group-hover:text-primary">
              <FaGithub size={16} />
              Code
            </Button>
            <Button variant="primary" size="sm" className="flex-1 shadow-[0_0_15px_rgba(79,70,229,0.3)]">
              <ExternalLink size={16} />
              Demo
            </Button>
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
};

export const Projects = () => {
  return (
    <Section id="projects" className="bg-background relative overflow-visible z-20">
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none" />

      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold font-sans text-white mb-4">
          Featured <span className="text-primary">Projects</span>
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent rounded-full mx-auto" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 perspective-1000">
        {PROJECTS.map((project, idx) => (
          <TiltCard key={project.title} project={project} index={idx} />
        ))}
      </div>
    </Section>
  );
};
