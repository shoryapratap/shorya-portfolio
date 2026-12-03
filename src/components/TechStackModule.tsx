import React from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

interface StackItem {
  name: string;
  spec: string;
  icon: string;
  tall?: boolean;
  land?: boolean;
}

interface StackGroup {
  title: string;
  items: StackItem[];
}

const STACK_GROUPS: StackGroup[] = [
  {
    title: "Languages & Core",
    items: [
      { name: "Python", spec: "Pandas, NumPy, AsyncIO", icon: "python.svg" },
      { name: "Java", spec: "JDK 21, TCP sockets, threads", icon: "java.svg", tall: true },
      { name: "C++", spec: "STL, pointers, graph DSA", icon: "c-plusplus.svg" },
      { name: "TypeScript", spec: "Strict typed web & APIs", icon: "typescript.svg" },
    ],
  },
  {
    title: "Data, ML & BI",
    items: [
      { name: "PyTorch", spec: "ResNet CNNs & autoencoders", icon: "pytorch.svg" },
      { name: "Airflow", spec: "Scheduled ETL orchestration", icon: "airflow.svg" },
      { name: "Tableau", spec: "Executive cohort dashboards", icon: "tableau.svg" },
      { name: "Power BI", spec: "RFM & funnel reporting", icon: "power-bi.svg", tall: true },
    ],
  },
  {
    title: "Backend & Storage",
    items: [
      { name: "FastAPI", spec: "Low-latency inference APIs", icon: "fastapi.svg" },
      { name: "PostgreSQL", spec: "Window queries & warehousing", icon: "postgres.svg" },
      { name: "MySQL", spec: "Indexed relational schemas", icon: "mysql.svg" },
      { name: "Redis", spec: "Real-time event caching", icon: "redis.svg" },
    ],
  },
  {
    title: "Frontend & Delivery",
    items: [
      { name: "React 19", spec: "Concurrent UI & hooks", icon: "react.svg" },
      { name: "Next.js", spec: "App Router & static exports", icon: "nextjs.svg" },
      { name: "Tailwind CSS", spec: "Design systems & tokens", icon: "tailwindcss.svg", land: true },
      { name: "Docker", spec: "Multi-stage container builds", icon: "docker.svg", land: true },
    ],
  },
];

export default function TechStackModule() {
  return (
    <section
      className="section"
      id="stack"
      style={{ ["--h" as string]: 1, ["--hm" as string]: 2 }}
    >
      <div className="wrap">
        <div className="section-head" data-seq="head">
          <h2>Technical stack and production tools</h2>
          <p className="muted">
            Selected for mathematical accuracy in data pipelines and deterministic latency in concurrent backends.
          </p>
        </div>

        <div className="grid fill ic-dark">
          {STACK_GROUPS.map((group, groupIdx) => (
            <article
              key={group.title}
              className="card m-nolift span-3 stack-card"
              data-seq="card"
              style={{ ["--seq-d" as string]: `${80 + groupIdx * 85}ms` }}
            >
              <h3>{group.title}</h3>
              <ul className="stack-tools">
                {group.items.map((item, itemIdx) => {
                  const shapeClass = item.tall
                    ? "ic-tall"
                    : item.land
                      ? "ic-land"
                      : "";
                  return (
                    <li
                      key={item.name}
                      className="stack-tool"
                      data-seq="row"
                      style={{ ["--seq-d" as string]: `${160 + groupIdx * 65 + itemIdx * 45}ms` }}
                    >
                      <span className="ic-tile ic-tile--sm" aria-hidden="true">
                        <img
                          className={`ic ic-24 ${shapeClass}`.trim()}
                          src={`${basePath}/assets/icons/${item.icon}`}
                          alt=""
                          width={24}
                          height={24}
                          loading="lazy"
                        />
                      </span>
                      <div>
                        <div className="stack-tool__name">{item.name}</div>
                        <div className="stack-tool__spec">{item.spec}</div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
