"use client";

import dynamic from "next/dynamic";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

const Hero = dynamic(() => import("@/components/Hero"), {
  ssr: false,
  loading: () => <section className="relative min-h-screen w-full" />,
});

export default function Home() {
  return (
    // Kita biarkan transparan, background akan diambil dari layout.tsx
    <main className="min-h-screen text-white font-sans selection:bg-purple-500/30">
      <Hero />
      <About />
      <Projects />
      <Contact />
    </main>
  );
}
