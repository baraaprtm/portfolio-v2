"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  FileCode,
  Code2,
  Layout,
  Layers,
  Server,
  GitBranch,
  PenTool,
  Database,
  Globe,
  Gamepad2,
} from "lucide-react";

const skills = [
  { name: "HTML5", icon: FileCode, color: "text-orange-500" },
  { name: "CSS3", icon: Layers, color: "text-blue-400" },
  { name: "JavaScript", icon: FileCode, color: "text-yellow-400" },
  { name: "React", icon: Code2, color: "text-cyan-400" },
  { name: "Next.js", icon: Layout, color: "text-white" },
  { name: "Tailwind CSS", icon: Layers, color: "text-teal-400" },
  { name: "CodeIgniter", icon: Server, color: "text-red-500" },
  { name: "PHP", icon: Server, color: "text-indigo-400" },
  { name: "MySQL", icon: Database, color: "text-blue-600" },
  { name: "Database", icon: Database, color: "text-sky-500" },
  { name: "Git", icon: GitBranch, color: "text-orange-500" },
  { name: "UI / UX", icon: PenTool, color: "text-pink-500" },
  { name: "Responsive", icon: Layout, color: "text-green-400" },
  { name: "Interactive UI", icon: Layers, color: "text-purple-400" },
  { name: "Business", icon: Globe, color: "text-emerald-400" },
  { name: "Corporate", icon: Globe, color: "text-gray-300" },
  { name: "JS Logic", icon: Code2, color: "text-yellow-300" },
  { name: "Game Logic", icon: Gamepad2, color: "text-red-400" },
];

export default function About() {
  const marqueeItems = [...skills, ...skills, ...skills];

  return (
    <section id="about" className="py-20 relative overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10 order-2 lg:order-1 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-secondary-400 to-primary-500 font-heading tracking-tight">
                About Me
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed font-body">
                Hello! I'm{" "}
                <span className="text-primary-400 font-semibold font-heading">
                  Baraa Pratama
                </span>
                , I am a passionate Frontend Developer based in Indonesia. I
                specialize in building websites that are not only functional but
                also visually appealing and user-friendly. My focus is on
                creating clean code and intuitive interfaces. I enjoy solving
                problems and learning new technologies to improve user
                experience.
              </p>
            </motion.div>

            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-[1px] w-8 bg-primary-500" />
                <span className="text-sm font-bold text-primary-400 uppercase tracking-widest font-heading">
                  Tech Stack
                </span>
              </div>

              <div className="relative w-full overflow-hidden">
                <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black to-transparent z-10" />

                <div className="flex gap-6 w-max animate-marquee-left items-center px-4">
                  {marqueeItems.map((skill, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-primary-500/50 transition-all cursor-default"
                    >
                      <skill.icon size={24} className={`${skill.color}`} />
                      <span className="text-sm font-medium text-gray-200 font-body">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative w-full overflow-hidden">
                <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black to-transparent z-10" />

                <div className="flex gap-6 w-max animate-marquee-right items-center px-4">
                  {[...marqueeItems].reverse().map((skill, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-primary-500/50 transition-all cursor-default"
                    >
                      <skill.icon size={24} className={`${skill.color}`} />
                      <span className="text-sm font-medium text-gray-200 font-body">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end lg:pr-10 relative"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-600 to-secondary-600 rounded-2xl rotate-6 opacity-40 blur-lg z-0" />

              <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl z-10">
                <Image
                  src="/me.jpeg"
                  alt="Baraa Pratama"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
