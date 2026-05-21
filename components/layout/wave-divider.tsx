"use client";

import { motion } from "framer-motion";

interface WaveDividerProps {
  flip?: boolean;
  className?: string;
  variant?: "single" | "double" | "triple";
  color?: string;
  children?: React.ReactNode;
  withText?: boolean;
}

export function WaveDivider({
  flip = false,
  className = "",
  variant = "triple",
  color = "#ffffff",
  children,
  withText = false,
}: WaveDividerProps) {
  const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

  // Single hill path
  const singleHillPath =
    "M0,60 L0,100 L1440,100 L1440,60 C1200,20 1080,80 960,40 C840,0 720,60 600,30 C480,0 360,50 240,20 C120,50 60,30 0,60 Z";

  // Double layered hills
  const doubleHillPaths = {
    back: "M0,70 L0,100 L1440,100 L1440,70 C1260,30 1140,85 1020,50 C900,15 780,70 660,40 C540,10 420,60 300,30 C180,60 90,40 0,70 Z",
    front:
      "M0,80 L0,100 L1440,100 L1440,75 C1320,45 1200,90 1080,60 C960,30 840,75 720,50 C600,25 480,65 360,40 C240,70 120,50 0,80 Z",
  };

  // Triple layered hills (most realistic)
  const tripleHillPaths = {
    back: "M0,50 L0,100 L1440,100 L1440,55 C1260,20 1140,75 1020,40 C900,5 780,60 660,30 C540,0 420,50 300,20 C180,50 90,30 0,50 Z",
    middle:
      "M0,65 L0,100 L1440,100 L1440,68 C1300,38 1180,85 1060,55 C940,25 820,70 700,45 C580,20 460,60 340,35 C220,60 110,45 0,65 Z",
    front:
      "M0,78 L0,100 L1440,100 L1440,80 C1320,55 1200,92 1080,68 C960,44 840,80 720,60 C600,40 480,72 360,52 C240,75 120,60 0,78 Z",
  };

  return (
    <div
      className={`relative w-full overflow-hidden leading-none ${className}`}
      style={{
        transform: flip ? "rotate(180deg)" : undefined,
        // Prevent any inherited border/outline from showing
        border: "none",
        outline: "none",
        display: "block",
        lineHeight: 0,
      }}
    >
      {/* Text Content Container (positioned over hills) */}
      {withText && children && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 0.2, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="absolute inset-0 z-20 flex items-center justify-center px-6"
          style={{ transform: flip ? "rotate(180deg)" : undefined }}
        >
          <div className="text-center max-w-3xl">{children}</div>
        </motion.div>
      )}

      {/* SVG Hills */}
      <div
        className="relative w-full h-24 md:h-32 lg:h-40"
        style={{ lineHeight: 0, display: "block" }}
      >
        {variant === "single" && (
          <svg
            viewBox="0 0 1440 100"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="absolute bottom-0 w-full h-full"
            style={{ display: "block" }}
          >
            <motion.path
              d={singleHillPath}
              fill={color}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
            />
          </svg>
        )}

        {variant === "double" && (
          <svg
            viewBox="0 0 1440 100"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="absolute bottom-0 w-full h-full"
            style={{ display: "block" }}
          >
            <motion.path
              d={doubleHillPaths.back}
              fill={color}
              opacity="0.6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 0.6, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE }}
            />
            <motion.path
              d={doubleHillPaths.front}
              fill={color}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            />
          </svg>
        )}

        {variant === "triple" && (
          <svg
            viewBox="0 0 1440 100"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="absolute bottom-0 w-full h-full"
            style={{ display: "block" }}
          >
            {/* Back hill - most transparent */}
            <motion.path
              d={tripleHillPaths.back}
              fill={color}
              opacity="0.5"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 0.5, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE }}
            />
            {/* Middle hill */}
            <motion.path
              d={tripleHillPaths.middle}
              fill={color}
              opacity="0.75"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 0.75, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            />
            {/* Front hill - full color */}
            <motion.path
              d={tripleHillPaths.front}
              fill={color}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            />
          </svg>
        )}
      </div>
    </div>
  );
}
