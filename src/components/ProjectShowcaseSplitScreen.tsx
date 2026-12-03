"use client";

import React, { useState } from "react";
import { PROJECTS_DATA, ProjectItem } from "@/data/projectsData";

export default function ProjectShowcaseSplitScreen() {
  const [activeProject, setActiveProject] = useState<ProjectItem>(PROJECTS_DATA[0]);

  return (
    <div className="w-full relative py-12 space-y-12">
      <div className="text-center space-y-2">
        <span className="text-xs font-mono uppercase tracking-widest text-[#D2FF2A]">
          DESIGN OPTION 02
        </span>
        <h2 className="font-gued text-3xl sm:text-5xl font-bold text-white">
          Sticky Telemetry Split-Screen
        </h2>
        <p className="text-sm text-[#a3a3a3] max-w-xl mx-auto">
          Left panel stays pinned with live telemetry & stats while project cards slide on the right.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative max-w-7xl mx-auto">
        {/* Sticky Left Telemetry Panel (5 cols) */}
        <div className="lg:col-span-5 sticky top-28 border border-[#444340] bg-[#1a1918] p-6 lg:p-8 rounded-3xl space-y-6 shadow-2xl">
          <div className="flex items-center justify-between border-b border-[#444340]/60 pb-4">
            <span className="text-xs font-mono text-[#D2FF2A] uppercase tracking-wider">
              Project {activeProject.num} / 08
            </span>
            <span className="text-[11px] font-mono text-[#a3a3a3] uppercase border border-[#444340] px-2.5 py-1 rounded-full">
              {activeProject.category}
            </span>
          </div>

          <div className="space-y-3">
            <h3 className="text-2xl lg:text-3xl font-bold text-white leading-tight">
              {activeProject.title}
            </h3>
            <p className="text-sm text-[#b5b3ad] leading-relaxed">
              {activeProject.tagline}
            </p>
          </div>

          {/* Live Metrics */}
          <div className="space-y-3 pt-2">
            <span className="text-[11px] font-mono uppercase text-[#a3a3a3]">
              Telemetry & Benchmark Metrics
            </span>
            <div className="grid grid-cols-1 gap-2">
              {activeProject.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex items-center justify-between border border-[#444340]/60 bg-[#121211] px-4 py-2.5 rounded-xl font-mono text-xs"
                >
                  <span className="text-[#a3a3a3]">{m.label}</span>
                  <span className="font-bold text-[#D2FF2A]">{m.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {activeProject.stack.map((s) => (
              <span
                key={s}
                className="px-3 py-1 text-[11px] font-mono border border-[#444340] bg-[#121211] text-white rounded-full"
              >
                {s}
              </span>
            ))}
          </div>

          <a
            href={activeProject.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#ffffff] text-white font-mono text-xs uppercase tracking-wider hover:bg-white hover:text-black transition-all rounded-xl"
          >
            <span>Explore Codebase</span>
            <span>↗</span>
          </a>
        </div>

        {/* Right Scrollable Cards (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          {PROJECTS_DATA.map((proj) => (
            <div
              key={proj.id}
              onMouseEnter={() => setActiveProject(proj)}
              className={`border p-6 lg:p-8 rounded-3xl space-y-6 transition-all duration-300 ${
                activeProject.id === proj.id
                  ? "border-[#D2FF2A] bg-[#1a1918] shadow-2xl scale-[1.01]"
                  : "border-[#444340] bg-[#141312] opacity-80"
              }`}
            >
              <div className="flex items-center justify-between border-b border-[#444340]/40 pb-4">
                <span className="font-gued text-2xl font-bold text-[#D2FF2A]">
                  {proj.num}
                </span>
                <span className="text-xs font-mono text-[#a3a3a3]">
                  {proj.category}
                </span>
              </div>

              <h4 className="text-xl sm:text-2xl font-bold text-white">
                {proj.title}
              </h4>
              <p className="text-sm text-[#b5b3ad] leading-relaxed">
                {proj.description}
              </p>

              {/* Code Snippet Box */}
              <div className="border border-[#444340]/60 bg-[#0c0c0b] p-4 rounded-xl font-mono text-xs text-[#38BDF8] overflow-x-auto">
                <pre className="text-[11px] leading-relaxed text-[#b5b3ad] whitespace-pre-wrap">
                  <code>{proj.highlightCode}</code>
                </pre>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
