"use client";

import React, { useRef } from "react";
import { PROJECTS_DATA } from "@/data/projectsData";
import ProjectVisuals from "@/components/ProjectVisuals";

const FEATURED_FX: Record<string, { fx: string; seed: string; params: string }> = {
  "proj-1": {
    fx: "grid-pulse",
    seed: "11",
    params: '{"cell":42,"pulses":7,"speed":170,"glow":0.7,"trace":0.75,"lineOpacity":0.16}',
  },
  "proj-2": {
    fx: "dot-terrain",
    seed: "23",
    params: '{"spacing":15,"amplitude":0.16,"speed":0.09,"crest":0.9,"opacity":0.8,"calm":0.55}',
  },
  "proj-3": {
    fx: "contour-lines",
    seed: "37",
    params: '{"levels":22,"scale":1.5,"opacity":0.42,"tint":0.75,"speed":0.025,"calm":0.5}',
  },
};

const FEATURED_IDS = ["proj-1", "proj-2", "proj-3"];
const FX_PALETTE = '{"bg":"#0c0e0c","surface":"#151914","ink":"#ffffff","accent":"#dafa9c"}';

export default function PinnedProjects() {
  const featured = PROJECTS_DATA.filter((p) => FEATURED_IDS.includes(p.id));
  const sectionRef = useRef<HTMLElement>(null);
  const visualsRef = useRef<HTMLDivElement>(null);

  const jumpToChapter = (index: number) => {
    const sec = sectionRef.current;
    if (!sec) return;
    const top = sec.getBoundingClientRect().top + window.scrollY;
    const hold = Math.max(0, sec.offsetHeight - window.innerHeight);
    if (hold <= 0) return;
    const progress = (index + 0.25) / featured.length;
    window.scrollTo({ top: Math.round(top + hold * progress), behavior: "smooth" });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = visualsRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--rx", `${((0.5 - ny) * 5).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((nx - 0.5) * 6).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(nx * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(ny * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = visualsRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <section
      ref={sectionRef}
      className="section"
      id="projects"
      data-moment="pinned-chapters"
    >
      <div className="container mo-pc__grid">
        <div className="mo-pc__text">
          <h2>Flagship engineering case studies</h2>
          <ol className="mo-pc__steps">
            {featured.map((project, idx) => {
              const fxCfg = FEATURED_FX[project.id];
              return (
                <li
                  key={project.id}
                  className="mo-pc__step"
                  onClick={() => jumpToChapter(idx)}
                >
                  <h3>
                    <span className="mono chapter-step-num">{project.num}</span>
                    {project.title}
                  </h3>
                  <p>{project.description}</p>
                  <figure className="mo-pc__visual mo-pc__visual--lit chapter-chamber">
                    {fxCfg && (
                      <div
                        className="chapter-fx"
                        data-fx={fxCfg.fx}
                        data-fx-seed={fxCfg.seed}
                        data-fx-palette={FX_PALETTE}
                        data-fx-params={fxCfg.params}
                        aria-hidden="true"
                      />
                    )}
                    <div className="chapter-panel chapter-panel--hud">
                      <div className="chapter-panel__top">
                        <span className="t-label">
                          {project.num} · {project.category}
                        </span>
                        <span className="mono t-small muted">
                          {project.stack.slice(0, 3).join(" · ")}
                        </span>
                      </div>

                      <ProjectVisuals projectId={project.id} />

                      <dl className="chapter-panel__metrics">
                        {project.metrics.map((m) => (
                          <div key={m.label} className="chapter-metric">
                            <dt>{m.label}</dt>
                            <dd>{m.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </figure>
                </li>
              );
            })}
          </ol>
        </div>

        <div
          ref={visualsRef}
          className="mo-pc__visuals frame"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        />
      </div>
    </section>
  );
}

