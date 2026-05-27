import React from "react";

interface GlowProps {
  className?: string;
  color?: "sky" | "navy" | "cyan" | "mixed";
  size?: "sm" | "md" | "lg" | "xl";
}

export default function Glow({
  className = "",
  color = "sky",
  size = "md",
}: GlowProps) {
  const colorMap = {
    sky: "bg-brand-sky/20 dark:bg-brand-sky/10",
    navy: "bg-brand-navy/10 dark:bg-brand-navy/30",
    cyan: "bg-cyan-400/20 dark:bg-cyan-500/10",
    mixed: "bg-gradient-to-br from-brand-sky/20 to-brand-navy/10",
  };

  const sizeMap = {
    sm: "w-48 h-48 blur-2xl",
    md: "w-72 h-72 blur-3xl",
    lg: "w-96 h-96 blur-4xl",
    xl: "w-[32rem] h-[32rem] blur-[80px]",
  };

  return (
    <div
      className={`absolute rounded-full pointer-events-none mix-blend-multiply filter animate-glow ${colorMap[color]} ${sizeMap[size]} ${className}`}
      aria-hidden="true"
    />
  );
}
