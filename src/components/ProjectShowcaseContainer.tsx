"use client";

import React, { useMemo, useRef, useState } from "react";
import { PROJECTS_DATA } from "@/data/projectsData";
import ProjectVisuals from "@/components/ProjectVisuals";

type FilterKey = "all" | "ml" | "systems";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All (8)" },
  { key: "ml", label: "Data & ML (5)" },
  { key: "systems", label: "Systems & Eng (3)" },
];

const ML_IDS = new Set(["proj-2", "proj-3", "proj-4", "proj-5", "proj-8"]);

export default function ProjectShowcaseContainer() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selectedId, setSelectedId] = useState<string>(PROJECTS_DATA[0].id);
  const detailRef = useRef<HTMLDivElement>(null);

  const visibleProjects = useMemo(() => {
    if (filter === "ml") return PROJECTS_DATA.filter((p) => ML_IDS.has(p.id));
    if (filter === "systems") return PROJECTS_DATA.filter((p) => !ML_IDS.has(p.id));
    return PROJECTS_DATA;
  }, [filter]);

  const activeProject =
    visibleProjects.find((p) => p.id === selectedId) || visibleProjects[0];

  const handleFilterChange = (next: FilterKey) => {
    setFilter(next);
    const nextList =
      next === "ml"
        ? PROJECTS_DATA.filter((p) => ML_IDS.has(p.id))
        : next === "systems"
          ? PROJECTS_DATA.filter((p) => !ML_IDS.has(p.id))
          : PROJECTS_DATA;
    if (nextList.length && !nextList.some((p) => p.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const handleDetailMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = detailRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
  };

  return (
    <section
      className="section ground-surface"
      id="archive"
      data-screen="free"
      style={{ ["--h" as string]: 1, ["--hm" as string]: 2 }}
    >
      <div className="wrap">
        <div className="section-head section-head--split" data-seq="head">
          <div>
            <h2>All eight projects workbench</h2>
            <p className="muted">
              Select a domain filter or project record to inspect architecture metrics and source snippets.
            </p>
          </div>

          <div className="tabs m-tabs" role="tablist" aria-label="Filter projects by discipline">
            {FILTERS.map((f) => {
              const selected = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className="tab"
                  onClick={() => handleFilterChange(f.key)}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="workbench ui" data-visual="" data-seq="card" style={{ ["--seq-d" as string]: "90ms" }}>
          <div className="workbench__list" role="listbox" aria-label="Project list">
            {visibleProjects.map((project, idx) => {
              const isSelected = activeProject.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className="workbench__item"
                  data-seq="row"
                  style={{ ["--seq-d" as string]: `${140 + idx * 42}ms` }}
                  onClick={() => setSelectedId(project.id)}
                >
                  <span className="workbench__num">{project.num}</span>
                  <span className="workbench__title">{project.title}</span>
                  <span className="workbench__cat">{project.category.split("&")[0].trim()}</span>
                </button>
              );
            })}
          </div>

          <div
            ref={detailRef}
            className="workbench__detail"
            onPointerMove={handleDetailMove}
          >
            <div key={activeProject.id} className="workbench__stage">
              <div className="stack-4 workbench__stagger-1">
                <div className="telemetry-card__head">
                  <div>
                    <span className="t-label muted">
                      {activeProject.num} / {activeProject.category}
                    </span>
                    <h3>{activeProject.title}</h3>
                  </div>
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link t-small"
                  >
                    Source repository
                  </a>
                </div>

                <p>{activeProject.description}</p>

                <div className="workbench__stagger-2">
                  <ProjectVisuals projectId={activeProject.id} compact />
                </div>

                <div className="telemetry-card__stats workbench__stagger-3">
                  {activeProject.metrics.map((metric) => (
                    <div key={metric.label} className="telemetry-stat telemetry-stat--animated">
                      <span className="telemetry-stat__label">{metric.label}</span>
                      <span className="t-card">{metric.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {activeProject.highlightCode && (
                <pre className="workbench__code workbench__stagger-4">
                  <code>{activeProject.highlightCode}</code>
                </pre>
              )}

              <div className="workbench__stack workbench__stagger-5">
                {activeProject.stack.map((tech) => (
                  <span key={tech} className="pill mono">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
