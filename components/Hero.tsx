"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Send } from "lucide-react";
import ShimmerButton from "./ShimmerButton";
import ConstellationBackground from "./ConstellationBackground";

export default function Hero() {
  const scrollToProjects = () => {
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
    >
      <ConstellationBackground
        particleColor="rgba(255, 255, 255, 0.7)"
        lineColor="rgba(255, 255, 255, 0.15)"
        bg="rgba(5,5,5,1)"
      />

      <div className="container mx-auto px-4 text-center z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center gap-4 mb-8"
        >
          {[
            { icon: Github, link: "https://github.com/baraaprtm" },
            { icon: Send, link: "https://t.me/baraaprtm" },
          ].map((social, idx) => (
            <a
              key={idx}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all hover:scale-110 text-gray-300 hover:text-white"
            >
              <social.icon size={20} />
            </a>
          ))}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold mb-6 tracking-tight font-heading"
        >
          Hello, I'm Baraa Pratama
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-2xl md:text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-secondary-400 to-primary-500 font-heading tracking-tight"
        >
          I am a Frontend Dev
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-body leading-relaxed"
        >
          Creating clean, responsive, and interactive web experiences with
          modern technology.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <ShimmerButton
            onClick={scrollToProjects}
            className="bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-500 hover:to-secondary-500 text-white font-bold py-4 px-8 rounded-lg shadow-lg cursor-pointer font-heading"
          >
            View Projects
            <ArrowRight className="ml-2 inline-block" size={20} />
          </ShimmerButton>

          <button
            onClick={scrollToContact}
            className="px-8 py-3 rounded-lg border border-white/20 hover:bg-white/10 text-white transition-colors font-body"
          >
            Contact Me
          </button>
        </motion.div>
      </div>
    </section>
  );
}
