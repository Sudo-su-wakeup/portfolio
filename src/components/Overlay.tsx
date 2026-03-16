"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function Overlay() {
  const { scrollYProgress } = useScroll();

  // Opacity & translation maps for the three cinematic sections
  const op1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -100]);

  const op2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.2, 0.5], [100, -100]);

  const op3 = useTransform(scrollYProgress, [0.5, 0.6, 0.8, 0.95], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.5, 0.95], [100, -100]);

  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex h-full w-full items-center justify-center font-sans">
      {/* Section 1 */}
      <motion.div
        style={{ opacity: op1, y: y1 }}
        className="absolute flex flex-col items-center text-center px-4"
      >
        <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter drop-shadow-2xl">
          Manish Yadav
        </h1>
      </motion.div>

      {/* Section 2 */}
      <motion.div
        style={{ opacity: op2, y: y2 }}
        className="absolute left-[5%] md:left-[15%] text-left"
      >
        <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight drop-shadow-2xl max-w-2xl leading-tight lg:leading-tight">
          I build digital{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-blue-400 via-cyan-300 to-indigo-500 drop-shadow-[0_0_20px_rgba(56,189,248,0.4)]">
            experiences.
          </span>
        </h2>
      </motion.div>

      {/* Section 3 */}
      <motion.div
        style={{ opacity: op3, y: y3 }}
        className="absolute right-[5%] md:right-[15%] text-right"
      >
        <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)] max-w-2xl ml-auto leading-[1.1]">
          Bridging{" "}
          <span className="italic font-light text-zinc-400 font-serif">design</span>{" "}
          <br />
          and{" "}
          <span className="font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 font-medium text-4xl md:text-6xl tracking-tight">
            engineering.
          </span>
        </h2>
      </motion.div>
    </div>
  );
}
