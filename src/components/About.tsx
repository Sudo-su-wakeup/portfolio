"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const strengths = [
    "Quick learner with strong interest in cloud technologies and modern IT infrastructure.",
    "Self-motivated and consistent in upskilling through online courses, hands-on practice, and personal learning.",
    "Comfortable working in command-line environments and exploring new tools.",
    "Good team collaboration and communication skills developed through academic and group projects.",
    "Adaptable, organized, and willing to take initiative in learning and problem-solving.",
  ];

  return (
    <section className="relative z-20 bg-[#121212] py-24 px-6 md:px-12 lg:px-24 text-white overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-b from-white/[0.05] to-transparent border border-white/[0.08] backdrop-blur-xl relative"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 mix-blend-screen opacity-50 blur-[80px] rounded-full pointer-events-none" />
          
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-8">
            Strengths & <br className="hidden md:block" /> Personal Attributes
          </h2>
          
          <div className="space-y-6">
            {strengths.map((str, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex items-start gap-4"
              >
                <CheckCircle2 className="w-6 h-6 text-blue-500 shrink-0 mt-0.5" />
                <p className="text-lg md:text-xl text-zinc-300 font-light leading-relaxed">
                  {str}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
