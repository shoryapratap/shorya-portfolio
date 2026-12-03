import React from "react";

interface VisualProps {
  projectId: string;
  compact?: boolean;
}

function SocketMeshVisual() {
  return (
    <div className="viz-stage viz-stage--mesh" aria-hidden="true">
      <svg viewBox="0 0 360 112" className="viz-svg">
        <defs>
          <radialGradient id="vizHubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(218, 250, 156, 0.28)" />
            <stop offset="100%" stopColor="rgba(218, 250, 156, 0)" />
          </radialGradient>
        </defs>
        <circle cx="180" cy="56" r="46" fill="url(#vizHubGlow)" />
        {/* Socket conduits */}
        <path className="viz-conduit" d="M44 26 Q 112 28, 180 56" />
        <path className="viz-conduit" d="M44 86 Q 112 84, 180 56" />
        <path className="viz-conduit" d="M316 26 Q 248 28, 180 56" />
        <path className="viz-conduit" d="M316 86 Q 248 84, 180 56" />

        {/* Flowing encrypted packet beams */}
        <path className="viz-pulse viz-pulse--1" d="M44 26 Q 112 28, 180 56" />
        <path className="viz-pulse viz-pulse--2" d="M44 86 Q 112 84, 180 56" />
        <path className="viz-pulse viz-pulse--3" d="M180 56 Q 248 28, 316 26" />
        <path className="viz-pulse viz-pulse--4" d="M180 56 Q 248 84, 316 86" />

        {/* Central broker ring */}
        <circle className="viz-ring-outer" cx="180" cy="56" r="24" />
        <circle className="viz-ring-inner" cx="180" cy="56" r="14" />
        <text x="180" y="60" textAnchor="middle" className="viz-label viz-label--bright">
          8080
        </text>

        {/* Worker endpoints */}
        {[
          { x: 44, y: 26, label: "W-01" },
          { x: 44, y: 86, label: "W-02" },
          { x: 316, y: 26, label: "W-03" },
          { x: 316, y: 86, label: "W-04" },
        ].map((n, idx) => (
          <g key={n.label} className={`viz-node viz-node--${idx + 1}`}>
            <rect x={n.x - 22} y={n.y - 11} width="44" height="22" rx="6" className="viz-chip" />
            <circle cx={n.x - 13} cy={n.y} r="2.5" className="viz-dot" />
            <text x={n.x + 5} y={n.y + 3.5} textAnchor="middle" className="viz-label">
              {n.label}
            </text>
          </g>
        ))}
      </svg>
      <div className="viz-caption">
        <span className="viz-dot-live" />
        <span className="mono">AES-256 · 128 Thread Pool · &lt;2ms Broadcast</span>
      </div>
    </div>
  );
}

function VisionScanVisual() {
  const cells = [
    0.18, 0.25, 0.64, 0.92, 0.85, 0.34, 0.14, 0.22,
    0.24, 0.72, 0.96, 1.0, 0.88, 0.56, 0.28, 0.16,
    0.2, 0.52, 0.84, 0.91, 0.68, 0.42, 0.21, 0.14,
  ];
  return (
    <div className="viz-stage viz-stage--vision" aria-hidden="true">
      <div className="viz-vision-grid">
        <div className="viz-scanline" />
        {cells.map((v, idx) => (
          <span
            key={idx}
            className="viz-cell"
            style={{
              ["--alpha" as string]: v,
              ["--delay" as string]: `${(idx % 8) * 140}ms`,
            }}
          />
        ))}
      </div>
      <div className="viz-vision-readout">
        <div className="viz-ring-meter">
          <svg viewBox="0 0 56 56" className="viz-meter-svg">
            <circle cx="28" cy="28" r="22" className="viz-meter-track" />
            <circle cx="28" cy="28" r="22" className="viz-meter-arc" />
          </svg>
          <span className="mono viz-meter-val">98.4%</span>
        </div>
        <div className="viz-vision-meta">
          <span className="mono viz-tag">RESNET-50 CONV5</span>
          <span className="mono muted">Late Blight · 45ms/img</span>
        </div>
      </div>
    </div>
  );
}

function CurveSplineVisual({
  pathD,
  areaD,
  nodes,
  caption,
}: {
  pathD: string;
  areaD: string;
  nodes: { cx: number; cy: number; label: string }[];
  caption: string;
}) {
  return (
    <div className="viz-stage viz-stage--curve" aria-hidden="true">
      <svg viewBox="0 0 360 104" className="viz-svg">
        <defs>
          <linearGradient id="vizAreaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(218, 250, 156, 0.26)" />
            <stop offset="100%" stopColor="rgba(218, 250, 156, 0)" />
          </linearGradient>
        </defs>
        <line x1="16" y1="26" x2="344" y2="26" className="viz-grid-line" />
        <line x1="16" y1="54" x2="344" y2="54" className="viz-grid-line" />
        <line x1="16" y1="82" x2="344" y2="82" className="viz-grid-line" />
        <path d={areaD} fill="url(#vizAreaFill)" className="viz-area" />
        <path d={pathD} className="viz-spline" />
        {nodes.map((pt, idx) => (
          <g key={pt.label} className={`viz-marker viz-marker--${idx + 1}`}>
            <circle cx={pt.cx} cy={pt.cy} r="7" className="viz-marker-halo" />
            <circle cx={pt.cx} cy={pt.cy} r="3.2" className="viz-dot" />
            <text x={pt.cx} y={pt.cy - 10} textAnchor="middle" className="viz-label">
              {pt.label}
            </text>
          </g>
        ))}
      </svg>
      <div className="viz-caption">
        <span className="viz-dot-live" />
        <span className="mono">{caption}</span>
      </div>
    </div>
  );
}

function MonteCarloVisual() {
  const paths = [
    "M20 74 C 95 68, 165 48, 240 34 T 340 20",
    "M20 74 C 95 72, 165 56, 240 46 T 340 36",
    "M20 74 C 95 62, 165 40, 240 26 T 340 16",
    "M20 74 C 95 78, 165 66, 240 58 T 340 48",
    "M20 74 C 95 82, 165 78, 240 72 T 340 66",
  ];
  return (
    <div className="viz-stage viz-stage--curve" aria-hidden="true">
      <svg viewBox="0 0 360 104" className="viz-svg">
        <line x1="20" y1="78" x2="340" y2="78" className="viz-var-line" />
        {paths.map((d, i) => (
          <path
            key={i}
            d={d}
            className={i === 0 ? "viz-spline" : "viz-conduit viz-conduit--sim"}
            style={{ ["--delay" as string]: `${i * 120}ms` }}
          />
        ))}
        <text x="336" y="72" textAnchor="end" className="viz-label">
          99% VaR
        </text>
      </svg>
      <div className="viz-caption">
        <span className="viz-dot-live" />
        <span className="mono">100,000 Paths · Sharpe 2.41 Frontier</span>
      </div>
    </div>
  );
}

function DagPipelineVisual() {
  const stages = ["Extract", "Validate", "Star Schema", "Warehouse"];
  return (
    <div className="viz-stage viz-stage--dag" aria-hidden="true">
      <div className="viz-dag-track">
        {stages.map((step, i) => (
          <React.Fragment key={step}>
            <div className="viz-dag-node" style={{ ["--delay" as string]: `${i * 160}ms` }}>
              <span className="viz-dot-live" />
              <span className="mono">{step}</span>
            </div>
            {i < stages.length - 1 && <span className="viz-dag-beam" style={{ ["--delay" as string]: `${i * 220}ms` }} />}
          </React.Fragment>
        ))}
      </div>
      <div className="viz-caption">
        <span className="viz-dot-live" />
        <span className="mono">Airflow DAG · 50K rec/sec · 99.98% SLA</span>
      </div>
    </div>
  );
}

function AnomalySpikeVisual() {
  const bars = [22, 34, 28, 41, 26, 32, 92, 29, 36, 24, 30, 86, 25, 38, 27, 31];
  return (
    <div className="viz-stage viz-stage--bars" aria-hidden="true">
      <div className="viz-bars">
        {bars.map((h, i) => {
          const flagged = h > 70;
          return (
            <span
              key={i}
              className={`viz-bar ${flagged ? "is-flagged" : ""}`}
              style={{
                ["--bar-h" as string]: `${h}%`,
                ["--delay" as string]: `${i * 45}ms`,
              }}
            />
          );
        })}
      </div>
      <div className="viz-caption">
        <span className="viz-dot-live" />
        <span className="mono">Isolation Forest · 12ms/event · 94.2% Prec</span>
      </div>
    </div>
  );
}

export default function ProjectVisuals({ projectId, compact = false }: VisualProps) {
  return (
    <div className={`project-viz ${compact ? "project-viz--compact" : ""}`}>
      {projectId === "proj-1" && <SocketMeshVisual />}
      {projectId === "proj-2" && <VisionScanVisual />}
      {projectId === "proj-3" && (
        <CurveSplineVisual
          pathD="M18 22 C 88 24, 146 42, 206 52 S 294 64, 342 66"
          areaD="M18 22 C 88 24, 146 42, 206 52 S 294 64, 342 66 L 342 94 L 18 94 Z"
          nodes={[
            { cx: 112, cy: 36, label: "D30 · 86%" },
            { cx: 214, cy: 53, label: "D60 · 74%" },
            { cx: 318, cy: 65, label: "D90 · +18.4%" },
          ]}
          caption="XGBoost Cohort Survival · 0.925 AUC-ROC"
        />
      )}
      {projectId === "proj-4" && <MonteCarloVisual />}
      {projectId === "proj-5" && (
        <CurveSplineVisual
          pathD="M18 68 L 76 68 L 94 40 L 112 80 L 130 24 L 148 72 L 166 64 L 224 64 L 242 36 L 260 76 L 278 30 L 296 66 L 342 66"
          areaD="M18 68 L 76 68 L 94 40 L 112 80 L 130 24 L 148 72 L 166 64 L 224 64 L 242 36 L 260 76 L 278 30 L 296 66 L 342 66 L 342 94 L 18 94 Z"
          nodes={[
            { cx: 130, cy: 24, label: "SHAP Peak" },
            { cx: 278, cy: 30, label: "0.89 F1" },
          ]}
          caption="CoxPHFitter Hazard Trace · 22% Early Warning"
        />
      )}
      {projectId === "proj-6" && (
        <CurveSplineVisual
          pathD="M24 22 Q 110 26, 176 48 T 336 80"
          areaD="M24 22 Q 110 26, 176 48 T 336 80 L 336 94 L 24 94 Z"
          nodes={[
            { cx: 92, cy: 30, label: "1.2M Tx" },
            { cx: 192, cy: 52, label: "5 RFM Tiers" },
            { cx: 304, cy: 76, label: "VIP Core" },
          ]}
          caption="NTILE(5) RFM Funnel Partition"
        />
      )}
      {projectId === "proj-7" && <DagPipelineVisual />}
      {projectId === "proj-8" && <AnomalySpikeVisual />}
    </div>
  );
}
