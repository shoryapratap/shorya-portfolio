"use client";

import React from "react";
import { PROJECTS_DATA, ProjectItem } from "@/data/projectsData";

function CardItem({ project, index, total }: { project: ProjectItem; index: number; total: number }) {
  return (
    <div
      style={{ top: `calc(10% + ${index * 24}px)` }}
      className="sticky w-full max-w-5xl mx-auto rounded-3xl border border-[#444340] bg-[#1a1918] p-6 lg:p-10 shadow-2xl space-y-6 transition-all duration-300 group"
    >
      {/* Top Bar: Badge, Number, Category */}
      <div className="flex flex-wrap items-center justify-between border-b border-[#444340]/60 pb-4 gap-4">
        <div className="flex items-center gap-3">
          <span className="font-gued text-xl sm:text-2xl font-bold text-[#D2FF2A]">
            {project.num}
          </span>
          <span className="text-xs font-mono text-[#a3a3a3] uppercase tracking-wider">
            / {total < 10 ? `0${total}` : total} — {project.category}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="px-3 py-1 text-[11px] font-mono border border-[#444340] bg-[#121211] text-[#D2FF2A] rounded-full"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Main Grid: Info + Code Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Info (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-2xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
            {project.title}
          </h3>
          <p className="text-sm sm:text-base text-[#b5b3ad] font-normal leading-relaxed">
            {project.description}
          </p>

          {/* Metrics Grid */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="border border-[#444340]/60 bg-[#121211] p-3 rounded-xl space-y-1"
              >
                <div className="text-xs font-bold text-white">{m.value}</div>
                <div className="text-[10px] font-mono text-[#a3a3a3] uppercase">{m.label}</div>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border border-[#ffffff] text-white text-xs font-mono tracking-wider uppercase hover:bg-white hover:text-black transition-all rounded-full"
            >
              <span>View Source / Insights</span>
              <span>↗</span>
            </a>
          </div>
        </div>

        {/* Right Code/Console Window (5 cols) */}
        <div className="lg:col-span-5 border border-[#444340] bg-[#0c0c0b] rounded-xl p-4 font-mono text-xs text-[#38BDF8] overflow-x-auto shadow-inner">
          <div className="flex items-center gap-2 border-b border-[#333330] pb-2 mb-3 text-[#a3a3a3]">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
            <span className="text-[10px] ml-2 text-[#a3a3a3]">{project.id}.py</span>
          </div>
          <pre className="text-[11px] leading-relaxed text-[#b5b3ad] whitespace-pre-wrap">
            <code>{project.highlightCode}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

export default function ProjectShowcaseStacking() {
  return (
    <div className="w-full relative py-12 space-y-12">
      <div className="text-center space-y-2">
        <span className="text-xs font-mono uppercase tracking-widest text-[#D2FF2A]">
          DESIGN OPTION 01
        </span>
        <h2 className="font-gued text-3xl sm:text-5xl font-bold text-white">
          Stacking Card Deck Motion
        </h2>
        <p className="text-sm text-[#a3a3a3] max-w-xl mx-auto">
          Cards pin in place and stack over each other with 3D depth as you scroll down.
        </p>
      </div>

      <div className="space-y-12">
        {PROJECTS_DATA.map((project, index) => (
          <CardItem
            key={project.id}
            project={project}
            index={index}
            total={PROJECTS_DATA.length}
          />
        ))}
      </div>
    </div>
  );
}
