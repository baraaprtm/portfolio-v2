"use client";

import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Coffee Shop",
    description:
      "A modern and responsive coffee shop website featuring a clean user interface and smooth micro-interactions.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    image: "/project/coffee-shop.png",
    link: "https://baraaprtm.github.io/Coffee-Shop/",
    github: "https://github.com/baraaprtm/Coffee-Shop",
  },
  {
    title: "CI4 Login System",
    description:
      "A secure authentication system built with CodeIgniter 4 and Myth/Auth, focusing on best security practices.",
    tags: ["PHP", "CodeIgniter", "MySQL"],
    image: "/project/ci4login.png",
    github: "https://github.com/baraaprtm/ci4login",
  },
  {
    title: "Flexbox Animation",
    description:
      "An interactive educational project demonstrating the power and flexibility of CSS Flexbox layouts.",
    tags: ["CSS", "Interactive"],
    image: "/project/animation-flexbox.png",
    link: "https://baraaprtm.github.io/Flexbox-Animation/",
    github: "https://github.com/baraaprtm/Flexbox-Animation",
  },
  {
    title: "Landing Page",
    description:
      "A high-conversion landing page designed with a strong layout hierarchy and modern visual aesthetics.",
    tags: ["UI/UX", "Responsive Design"],
    image: "/project/landing-page.png",
    link: "https://baraaprtm.github.io/landing-page/",
    github: "https://github.com/baraaprtm/landing-page",
  },
  {
    title: "Whack-a-Mole Game",
    description:
      "A fun browser-based mini game showcasing DOM manipulation, game logic, and interactive state handling.",
    tags: ["Game", "JavaScript Logic"],
    image: "/project/whack-a-mole.png",
    link: "https://baraaprtm.github.io/Pukul-Tikus-Tanah/",
    github: "https://github.com/baraaprtm/Pukul-Tikus-Tanah",
  },
  {
    title: "Company Profile",
    description:
      "A professional corporate profile website designed to clearly present business services and branding.",
    tags: ["Corporate", "Business Website"],
    image: "/project/company-profile.png",
    link: "https://baraaprtm.github.io/Company-Profile/",
    github: "https://github.com/baraaprtm/Company-Profile",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-20 text-white overflow-hidden scroll-mt-16"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-secondary-400 to-primary-500 font-heading tracking-tight">
            Featured Projects
          </h2>
          {/* Ini gw ubah ke text-gray-300 biar lebih terang dari yang gray-400 tadi */}
          <p className="text-gray-300 text-base leading-relaxed font-body">
            A selection of projects I have worked on to sharpen my skills and
            deliver real-world solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-primary-500/50 hover:shadow-[0_0_30px_-10px_rgba(168,85,247,0.25)] flex flex-col"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold mb-2 transition-colors group-hover:text-primary-400 font-heading">
                  {project.title}
                </h3>

                {/* Deskripsi di dalam kartu juga text-gray-300 biar seragam dan terang */}
                <p className="text-gray-300 text-lg leading-relaxed font-body mb-4 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-md text-white font-heading font-bold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 mt-auto">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-white text-black font-medium hover:bg-gray-200 transition-colors font-heading font-bold"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${
                      project.link ? "" : "flex-1"
                    } flex items-center justify-center gap-2 py-2 px-4 rounded-lg border border-white/20 hover:bg-white/10 transition-colors font-heading font-bold`}
                  >
                    <Github size={16} />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
