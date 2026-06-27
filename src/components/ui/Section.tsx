"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import React from "react";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export const Section = ({ id, children, className, ...props }: SectionProps) => {
  return (
    <section id={id} className={cn("py-20 md:py-32 relative", className)} {...props}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="container mx-auto px-6 md:px-12 lg:px-24 max-w-7xl relative z-10"
      >
        {children}
      </motion.div>
    </section>
  );
};
