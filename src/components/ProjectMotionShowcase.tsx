"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { PROJECTS_DATA } from "@/data/projectsData";

export default function ProjectMotionShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track vertical scroll progress through the 600vh track
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth physics spring for buttery 60fps motion
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  // Translate horizontal track smoothly from 0% to -87.5% as user scrolls down
  // 8 projects: (8 - 1) / 8 = 87.5%
  const x = useTransform(smoothProgress, [0, 1], ["0%", "-87.5%"]);

  // Dynamic background radar rotation driven by scroll position
  const radarRotate = useTransform(smoothProgress, [0, 1], [0, 360]);
  const radarScale = useTransform(smoothProgress, [0, 0.5, 1], [0.9, 1.15, 0.9]);

  // Overall scroll progress percentage (0 - 100%)
  const progressPercent = useTransform(smoothProgress, [0, 1], [0, 100]);

  return (
    <div
      ref={containerRef}
      id="projects"
      className="relative w-full h-[600vh] bg-[#121211]"
    >
      {/* Sticky Viewport Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-6 px-4 sm:px-8 lg:px-12 bg-gradient-to-b from-[#181716] via-[#121211] to-[#0a0a0a]">
        {/* Animated Background 3D Radar Mesh */}
        <motion.div
          style={{ rotate: radarRotate, scale: radarScale }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-[#D2FF2A]/10 pointer-events-none select-none flex items-center justify-center"
        >
          <div className="w-[500px] h-[500px] rounded-full border border-dashed border-[#7C3AED]/20" />
          <div className="w-[300px] h-[300px] rounded-full border border-[#D2FF2A]/15" />
          <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-[#D2FF2A]/20 to-transparent" />
          <div className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-[#D2FF2A]/20 to-transparent" />
        </motion.div>

        {/* Top Header: Live Motion HUD */}
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between border-b border-[#444340]/60 pb-4 relative z-20">
          <div className="flex items-center gap-4">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D2FF2A] animate-pulse"></span>
            <span className="font-gued text-xl sm:text-2xl font-bold tracking-tight text-white uppercase">
              Scroll Motion Showcase
            </span>
            <span className="hidden sm:inline-block px-3 py-1 border border-[#444340] bg-[#1a1918] text-[#D2FF2A] font-mono text-[10px] uppercase rounded-full">
              8 Projects Scroll Pipeline
            </span>
          </div>

          {/* Dynamic Scroll Progress Bar */}
          <div className="flex items-center gap-3 font-mono text-xs text-[#a3a3a3]">
            <span className="hidden md:inline">SCROLL DISPLACEMENT:</span>
            <div className="w-24 sm:w-36 h-2 bg-[#252422] border border-[#444340] rounded-full overflow-hidden relative">
              <motion.div
                style={{ width: useTransform(progressPercent, (v) => `${v}%`) }}
                className="h-full bg-gradient-to-r from-[#D2FF2A] to-[#7C3AED]"
              />
            </div>
          </div>
        </div>

        {/* Main Fluid Horizontal Motion Stage */}
        <div className="relative w-full max-w-7xl mx-auto flex-1 flex items-center my-4 overflow-hidden z-20">
          <motion.div
            style={{ x }}
            className="flex items-center gap-8 lg:gap-12 w-[800%] h-full py-4"
          >
            {PROJECTS_DATA.map((project, idx) => (
              <motion.div
                key={project.id}
                className="w-[100vw] max-w-4xl h-full flex-shrink-0 border border-[#444340] bg-[#1a1918]/90 backdrop-blur-md p-6 lg:p-10 rounded-3xl flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-[#D2FF2A] transition-colors duration-300"
              >
                {/* Background Giant Watermark Index */}
                <span className="absolute right-4 bottom-0 font-gued text-[180px] sm:text-[260px] font-extrabold text-white/[0.03] select-none pointer-events-none leading-none">
                  {project.num}
                </span>

                {/* Card Top: Number, Category, Stack Pills */}
                <div className="flex flex-wrap items-center justify-between border-b border-[#444340]/60 pb-4 gap-4 relative z-10">
                  <div className="flex items-center gap-3">
                    <span className="font-gued text-2xl sm:text-4xl font-extrabold text-[#D2FF2A]">
                      {project.num}
                    </span>
                    <span className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider">
                      / 08 — {project.category}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 text-[11px] font-mono border border-[#444340] bg-[#121211] text-[#ffffff] rounded-full"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Body Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10 my-auto">
                  {/* Left Info (7 cols) */}
                  <div className="lg:col-span-7 space-y-4">
                    <h3 className="text-2xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#b5b3ad] font-normal leading-relaxed">
                      {project.description}
                    </p>

                    {/* Telemetry Metrics */}
                    <div className="grid grid-cols-3 gap-3 pt-2">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="border border-[#444340]/60 bg-[#121211] p-3 rounded-xl space-y-1"
                        >
                          <div className="text-sm font-bold text-[#D2FF2A]">
                            {m.value}
                          </div>
                          <div className="text-[10px] font-mono text-[#a3a3a3] uppercase truncate">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Console Sandbox (5 cols) */}
                  <div className="lg:col-span-5 border border-[#444340] bg-[#0c0c0b] rounded-2xl p-4 font-mono text-xs text-[#38BDF8] overflow-x-auto shadow-inner">
                    <div className="flex items-center gap-2 border-b border-[#333330] pb-2 mb-3 text-[#a3a3a3]">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
                      <span className="text-[10px] ml-2 text-[#a3a3a3]">
                        {project.id}_spec.py
                      </span>
                    </div>
                    <pre className="text-[11px] leading-relaxed text-[#d4d4d4] whitespace-pre-wrap font-mono">
                      <code>{project.highlightCode}</code>
                    </pre>
                  </div>
                </div>

                {/* Card Footer: Action Link */}
                <div className="pt-4 border-t border-[#444340]/60 flex justify-between items-center relative z-10">
                  <span className="text-xs font-mono text-[#a3a3a3] uppercase">
                    Scroll down to advance pipeline →
                  </span>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-transparent border border-[#ffffff] text-white text-xs font-mono tracking-wider uppercase hover:bg-white hover:text-black transition-all rounded-full"
                  >
                    <span>Source Code</span>
                    <span>↗</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Footer: Real-Time Timeline Tracker */}
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between border-t border-[#444340]/60 pt-4 relative z-20">
          <span className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider">
            PROJECT STREAM TRACKER
          </span>

          <div className="flex items-center gap-2 font-mono text-xs">
            {PROJECTS_DATA.map((p, idx) => (
              <div
                key={p.id}
                className="flex items-center gap-2"
              >
                <span className="text-[#a3a3a3] font-bold text-[11px]">
                  {p.num}
                </span>
                {idx < PROJECTS_DATA.length - 1 && (
                  <span className="text-[#444340] text-[10px]">―</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
