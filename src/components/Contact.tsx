"use client";

import { motion } from "framer-motion";
import { Section } from "./ui/Section";
import { GlassCard } from "./ui/GlassCard";
import { Button } from "./ui/Button";
import { Send, Mail, MapPin } from "lucide-react";
import { FaLinkedin, FaGithub, FaYoutube } from "react-icons/fa";
import React, { useState } from "react";

export const Contact = () => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setFormState({ name: "", email: "", subject: "", message: "" });
    alert("Message sent successfully!");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <Section id="contact" className="bg-background relative">
      <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-primary/10 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none" />

      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold font-sans text-white mb-4">
          Get In <span className="text-primary">Touch</span>
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent rounded-full mx-auto" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Left: Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <GlassCard className="p-8 md:p-10">
            <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-muted">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-muted/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-muted">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-muted/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-muted">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formState.subject}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-muted/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                  placeholder="How can I help you?"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-muted">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-muted/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none"
                  placeholder="Write your message here..."
                />
              </div>

              <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </GlassCard>
        </motion.div>

        {/* Right: Social Links & Info */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center gap-8"
        >
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white font-sans">Let's Connect</h3>
            <p className="text-muted leading-relaxed max-w-md">
              Whether you have a question, want to collaborate on a project, or just want to say hi, I'll try my best to get back to you!
            </p>
          </div>

          <div className="space-y-4">
            <a href="mailto:hello@satheeshsiva.com" className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm text-muted font-medium">Email</p>
                <p className="text-white font-medium">hello@satheeshsiva.com</p>
              </div>
            </a>
            
            <div className="flex items-center gap-4 p-4 rounded-xl">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-sm text-muted font-medium">Location</p>
                <p className="text-white font-medium">Remote / Global</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Social Profiles</h4>
            <div className="flex gap-4">
              <SocialLink href="#" icon={<FaLinkedin size={20} />} hoverColor="hover:bg-[#0077b5]" />
              <SocialLink href="#" icon={<FaGithub size={20} />} hoverColor="hover:bg-[#333]" />
              <SocialLink href="#" icon={<FaYoutube size={20} />} hoverColor="hover:bg-[#ff0000]" />
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

const SocialLink = ({ href, icon, hoverColor }: { href: string; icon: React.ReactNode; hoverColor: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white transition-all duration-300 hover:scale-110 hover:border-transparent ${hoverColor}`}
  >
    {icon}
  </a>
);
