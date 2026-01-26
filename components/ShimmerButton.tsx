import React from "react";
import { cn } from "@/lib/utils";

interface ShimmerButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  shimmerColor?: string;
  shimmerSize?: string;
}

export default function ShimmerButton({
  children,
  className,
  shimmerColor = "#ffffff",
  shimmerSize = "110%",
  ...props
}: ShimmerButtonProps) {
  return (
    <button
      className={cn(
        "group relative z-0 overflow-hidden rounded-md border border-white/20 bg-white/5 px-8 py-3 font-medium text-white transition-all duration-300 hover:bg-white/10",
        className
      )}
      style={{
        backgroundSize: "200% 200%",
      }}
      {...props}
    >
      <div
        className="absolute inset-0 z-0 h-full w-full translate-[-50%_-50%] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.3)] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:animate-shimmer"
        style={{
          backgroundSize: shimmerSize,
        }}
      />
      <span className="relative z-10">{children}</span>
    </button>
  );
}
