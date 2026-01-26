"use client";

import React, { useEffect, useRef } from "react";

interface ConstellationBackgroundProps {
  particleColor?: string;
  lineColor?: string;
  bg?: string;
  speed?: number;
  density?: number;
  connectionDistance?: number;
  mouseDistance?: number;
  showSpider?: boolean;
  spiderColor?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

const ConstellationBackground: React.FC<ConstellationBackgroundProps> = ({
  particleColor = "rgba(255, 255, 255, 0.7)",
  lineColor = "rgba(255, 255, 255, 0.2)",
  bg = "transparent",
  speed = 0.5,
  density = 15000,
  connectionDistance = 120,
  mouseDistance = 160,
  showSpider = true,
  spiderColor = "rgba(255, 255, 255, 0.9)",
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef<{ x: number | null; y: number | null }>({
    x: null,
    y: null,
  });
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    const init = () => {
      particlesRef.current = [];
      const count = Math.floor((canvas.width * canvas.height) / density);

      for (let i = 0; i < count; i++) {
        const size = Math.random() * 2 + 1;
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const vx = (Math.random() - 0.5) * speed;
        const vy = (Math.random() - 0.5) * speed;

        particlesRef.current.push({ x, y, vx, vy, size });
      }
    };

    const drawLines = (p1: Particle, p2: Particle) => {
      const dx = p1.x - p2.x;
      const dy = p1.y - p2.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < connectionDistance) {
        const opacity = 1 - dist / connectionDistance;
        ctx.beginPath();
        ctx.strokeStyle = lineColor.replace(/[\d\.]+\)$/g, `${opacity})`);
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
    };

    const drawMouseLines = (p: Particle) => {
      if (mouseRef.current.x === null || mouseRef.current.y === null) return;

      const dx = p.x - mouseRef.current.x;
      const dy = p.y - mouseRef.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < mouseDistance) {
        const opacity = 1 - dist / mouseDistance;
        ctx.beginPath();
        ctx.strokeStyle = lineColor.replace(/[\d\.]+\)$/g, `${opacity})`);
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
        ctx.stroke();
      }
    };

    const drawSpider = (x: number, y: number) => {
      ctx.save();
      ctx.translate(x, y);

      const time = Date.now() * 0.005;
      const legMove = Math.sin(time) * 1.5;

      ctx.strokeStyle = spiderColor;
      ctx.fillStyle = spiderColor;
      ctx.lineWidth = 1.5;
      ctx.lineCap = "round";

      for (let i = 0; i < 8; i++) {
        ctx.save();
        ctx.rotate((Math.PI * 2 * i) / 8);

        ctx.beginPath();
        ctx.moveTo(0, 0);

        const offset = i % 2 === 0 ? legMove : -legMove;

        ctx.lineTo(8 + offset, 8);
        ctx.lineTo(18 + offset, 0);

        ctx.stroke();
        ctx.restore();
      }

      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(2, -3, 2.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (bg !== "transparent") {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      const particles = particlesRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = particleColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          drawLines(p, particles[j]);
        }

        drawMouseLines(p);
      }

      if (
        showSpider &&
        mouseRef.current.x !== null &&
        mouseRef.current.y !== null
      ) {
        drawSpider(mouseRef.current.x, mouseRef.current.y);
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: null, y: null };
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    resize();
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [
    bg,
    connectionDistance,
    density,
    lineColor,
    mouseDistance,
    particleColor,
    speed,
    showSpider,
    spiderColor,
  ]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
        pointerEvents: "none",
        cursor: "none",
      }}
    />
  );
};

export default ConstellationBackground;
