import React from "react";
import { PROJECTS_DATA } from "@/data/projectsData";

const FEATURED_IDS = ["proj-1", "proj-2", "proj-3"];

export default function PinnedProjects() {
  const featured = PROJECTS_DATA.filter((p) => FEATURED_IDS.includes(p.id));

  return (
    <section className="section" id="projects" data-moment="pinned-chapters">
      <div className="container mo-pc__grid">
        <div className="mo-pc__text">
          <h2>Flagship engineering case studies</h2>
          <ol className="mo-pc__steps">
            {featured.map((project) => (
              <li key={project.id} className="mo-pc__step">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <figure className="mo-pc__visual mo-pc__visual--lit">
                  <div className="chapter-panel">
                    <div className="chapter-panel__top">
                      <span className="t-label">{project.category}</span>
                      <span className="mono t-small muted">{project.stack.slice(0, 3).join(" · ")}</span>
                    </div>

                    <pre className="chapter-panel__code">
                      <code>{project.highlightCode}</code>
                    </pre>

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
            ))}
          </ol>
        </div>

        <div className="mo-pc__visuals frame" />
      </div>
    </section>
  );
}

