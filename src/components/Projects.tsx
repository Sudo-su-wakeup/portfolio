"use client";

import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaJs, FaGithub, FaGitAlt } from "react-icons/fa";

const techIcons: Record<string, React.ReactNode> = {
  "HTML5": <FaHtml5 className="text-orange-500" />,
  "CSS3": <FaCss3Alt className="text-blue-500" />,
  "JavaScript": <FaJs className="text-yellow-400" />,
  "Git": <FaGitAlt className="text-orange-600" />,
  "GitHub": <FaGithub className="text-white" />,
};

const projects = [
  {
    title: "Web-Based Academic Platforms",
    desc: "Collaborative development of interactive web applications with basic frontend logic for form handling and navigation.",
    tags: ["HTML5", "CSS3", "JavaScript", "Git", "GitHub"],
  },
];

export default function Projects() {
  return (
    <section className="relative z-20 bg-[#121212] py-32 px-6 md:px-12 lg:px-24 text-white overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-500/10 mix-blend-screen opacity-30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            Academic Projects / Project Experience
            <span className="text-blue-500">.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-blue-500/40 transition-all duration-300"
              >
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-white/60 text-sm mb-6">{project.desc}</p>

                {/* Tech badges with icons */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tech) => (
                    <span
                      key={tech}
                      className="flex items-center gap-1.5 px-3 py-1 border border-white/20 rounded-full text-sm hover:border-blue-400 transition-colors"
                    >
                      {techIcons[tech]}
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}