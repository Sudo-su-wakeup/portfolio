"use client";

import { motion } from "framer-motion";
import { 
  Cloud, Terminal, Code2, Server, Globe, Zap, HardDrive, Shield, 
  Folder, Cpu, Box, GitBranch, Github, FileCode, Layout, Smartphone, MousePointerClick 
} from "lucide-react";

export default function Skills() {
  const categories = [
    {
      title: "Cloud Computing",
      icon: <Cloud className="w-8 h-8 text-blue-400" />,
      skills: [
        { name: "Cloud Models (IaaS, PaaS, SaaS)", logo: <Cloud className="w-4 h-4" /> },
        { name: "Oracle Cloud Infrastructure (OCI)", logo: <Server className="w-4 h-4" /> },
        { name: "Microsoft Azure Fundamentals", logo: <Globe className="w-4 h-4" /> },
        { name: "AWS Core Services & Architecture", logo: <Zap className="w-4 h-4" /> },
        { name: "Virtual Machines & Storage", logo: <HardDrive className="w-4 h-4" /> },
        { name: "Cloud Networking & Security", logo: <Shield className="w-4 h-4" /> },
      ],
      color: "from-blue-500/20 to-cyan-500/20",
      border: "border-blue-500/30",
    },
    {
      title: "Linux & Tools",
      icon: <Terminal className="w-8 h-8 text-emerald-400" />,
      skills: [
        { name: "Linux Environments & Commands", logo: <Terminal className="w-4 h-4" /> },
        { name: "File System Structure", logo: <Folder className="w-4 h-4" /> },
        { name: "User, File & Process Management", logo: <Cpu className="w-4 h-4" /> },
        { name: "Package Installation", logo: <Box className="w-4 h-4" /> },
        { name: "Git Version Control", logo: <GitBranch className="w-4 h-4" /> },
        { name: "GitHub Collaboration", logo: <Github className="w-4 h-4" /> },
      ],
      color: "from-emerald-500/20 to-teal-500/20",
      border: "border-emerald-500/30",
    },
    {
      title: "Development & Programming",
      icon: <Code2 className="w-8 h-8 text-indigo-400" />,
      skills: [
        { name: "Python Programming", logo: <Code2 className="w-4 h-4" /> },
        { name: "JavaScript (Frontend Logic)", logo: <FileCode className="w-4 h-4" /> },
        { name: "HTML5 & CSS3", logo: <Layout className="w-4 h-4" /> },
        { name: "Responsive Web Design", logo: <Smartphone className="w-4 h-4" /> },
        { name: "Interactive UI Implementation", logo: <MousePointerClick className="w-4 h-4" /> },
      ],
      color: "from-indigo-500/20 to-purple-500/20",
      border: "border-indigo-500/30",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="relative z-20 bg-[#121212] py-24 px-6 md:px-12 lg:px-24 text-white overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-blue-600/10 mix-blend-screen opacity-40 blur-[120px] pointer-events-none rounded-full transform -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            Technical Arsenal <span className="text-blue-500">.</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-lg md:text-xl max-w-2xl font-light">
            Core competencies spanning cloud architecture, systems administration, and software development.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className={`relative p-8 rounded-3xl bg-white/[0.02] border ${cat.border} backdrop-blur-md transition-all duration-500 hover:bg-white/[0.04] hover:-translate-y-2 group overflow-hidden`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl z-0`} />
              
              <div className="relative z-10">
                <div className="mb-6 inline-flex p-3 rounded-2xl bg-white/5 border border-white/10 shadow-lg">
                  {cat.icon}
                </div>
                <h3 className="text-2xl font-semibold mb-6 tracking-tight text-white/90">
                  {cat.title}
                </h3>
                <ul className="space-y-3">
                  {cat.skills.map((skill, sIdx) => (
                    <li key={sIdx} className="flex items-center text-zinc-300 font-light text-sm md:text-base leading-relaxed py-1">
                      <span className="mr-4 text-white/50 bg-white/5 p-1.5 rounded-md border border-white/5 shadow-sm">
                        {skill.logo}
                      </span>
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
