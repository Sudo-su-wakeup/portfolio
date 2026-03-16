"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";

export default function Certifications() {
  const certifications = [
    {
      title: "AWS Certified Cloud Practitioner (CLF-C02)",
      status: "Currently Preparing",
      details: ["AWS Core Services", "Cloud Concepts", "Billing & Pricing", "Security", "Architecture Basics"],
      glow: "from-amber-400/20 to-orange-500/20",
    },
    {
      title: "Decoding DevOps – From Basics to Advanced",
      status: "Pursuing",
      details: ["AWS", "Linux", "Jenkins", "GitLab", "GitHub Actions", "Terraform", "Ansible", "GitOps"],
      glow: "from-blue-400/20 to-indigo-500/20",
    },
    {
      title: "Docker and Kubernetes for Beginners",
      status: "Pursuing",
      details: ["Docker Engine", "Containerization", "Kubernetes Basics", "Deployment Concepts"],
      glow: "from-cyan-400/20 to-blue-500/20",
    }
  ];

  return (
    <section className="relative z-20 bg-[#121212] py-24 px-6 md:px-12 lg:px-24 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 md:mb-20 text-center"
        >
          <Award className="w-12 h-12 text-blue-500 mx-auto mb-6" />
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            Certifications & Courses
          </h2>
          <p className="mt-4 text-zinc-400 text-lg max-w-2xl mx-auto font-light">
            Continuous learning and certification to stay updated with modern cloud and DevOps ecosystems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15, ease: "easeOut" }}
              className="group relative p-8 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.04] flex flex-col h-full"
            >
              <div className={`absolute inset-0 bg-gradient-to-t ${cert.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl z-0 pointer-events-none`} />
              
              <div className="relative z-10 flex-grow">
                <span className="inline-block px-3 py-1 mb-4 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 border border-white/10 text-cyan-300">
                  {cert.status}
                </span>
                
                <h3 className="text-2xl font-bold tracking-tight text-white mb-6 leading-tight">
                  {cert.title}
                </h3>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {cert.details.map((detail, dIdx) => (
                    <span key={dIdx} className="px-3 py-1 text-sm rounded-md bg-white/5 text-zinc-300 font-light border border-white/5">
                      {detail}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
