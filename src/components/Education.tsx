"use client";

import { motion } from "framer-motion";

export default function Education() {
  const educationTimeline = [
    {
      degree: "Master of Computer Applications (MCA)",
      specialization: "Specialization in Cloud Computing",
      institution: "Jain (Deemed-to-be) University, Bengaluru",
      status: "Currently Pursuing",
      highlights: [
        "Focusing on cloud technologies, virtualization, and modern IT infrastructure.",
        "Developing deep understanding of cloud architecture, deployment models, and distributed systems."
      ]
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Regal College of Technology and Management",
      status: "Completed",
      highlights: [
        "Studied core subjects including programming, databases, networking, and web technologies.",
        "Worked on academic projects involving web applications and basic database integration."
      ]
    },
    {
      degree: "12th (Intermediate)",
      institution: "RCT PMM Rotary Inner Wheel",
      status: "Completed",
      highlights: [
        "Completed higher secondary education with core academic subjects.",
        "Built early interest in computers and information technology."
      ]
    }
  ];

  return (
    <section className="relative z-20 bg-[#121212] py-24 px-6 md:px-12 lg:px-24 text-white">
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            Academic Journey <span className="text-blue-500">.</span>
          </h2>
        </motion.div>

        <div className="relative border-l border-white/10 ml-4 md:ml-8 space-y-16">
          {educationTimeline.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Node */}
              <div className="absolute w-4 h-4 bg-blue-500 rounded-full left-[-8.5px] top-2 shadow-[0_0_15px_rgba(59,130,246,0.5)] ring-4 ring-[#121212]" />
              
              <div className="group relative bg-white/[0.02] border border-white/5 rounded-2xl p-6 md:p-8 backdrop-blur-sm transition-colors hover:bg-white/[0.04]">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white/90">
                      {item.degree}
                    </h3>
                    {item.specialization && (
                      <p className="text-blue-400 font-medium text-lg mt-1">
                        {item.specialization}
                      </p>
                    )}
                    <h4 className="text-xl text-zinc-400 font-light mt-2">
                      {item.institution}
                    </h4>
                  </div>
                  <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 border border-white/10 text-zinc-300 shrink-0 w-fit h-fit">
                    {item.status}
                  </span>
                </div>
                
                <ul className="mt-6 space-y-3">
                  {item.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="text-zinc-400 leading-relaxed font-light flex items-start">
                      <span className="mx-2 mt-1.5 w-1.5 h-1.5 rounded-full bg-zinc-600 shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
