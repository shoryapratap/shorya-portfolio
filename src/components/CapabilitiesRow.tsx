import React from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const PIPELINE_DIAGRAM = JSON.stringify({
  layout: "hub",
  alt: "Analytics Core connects Python, PostgreSQL, PyTorch, FastAPI, Airflow, and React.",
  center: { label: "Analytics Core", icon: "python" },
  spokes: [
    { label: "PostgreSQL", icon: "postgres" },
    { label: "PyTorch", icon: "pytorch" },
    { label: "FastAPI", icon: "fastapi" },
    { label: "Airflow", icon: "airflow" },
    { label: "Docker", icon: "docker" },
    { label: "React", icon: "react" },
  ],
});

export default function CapabilitiesRow() {
  return (
    <div className="grid fill">
      <article
        className="card card--open m-nolift span-6"
        data-seq="card"
        style={{ ["--seq-d" as string]: "90ms" }}
      >
        <h3>Automated Model &amp; Pipeline Checks</h3>
        <p>
          Every classifier, SQL cohort transform, and socket worker runs deterministic validation before deployment.
        </p>
        <div className="panel" data-ui-loop="">
          <div className="stage">
            <div className="at-rise fit" style={{ ["--fit-max" as string]: "440px", ["--ay" as string]: "20px" }}>
              <div className="ui ui-panel ui-term" data-ui="terminal-run">
                <div className="ui-term__head">
                  <span className="ui-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="ui-term__title">shorya/pipelines</span>
                  <span className="ui-meta">zsh</span>
                  <span className="ui-spacer" />
                  <span className="ui-chip ui-chip--plain ui-term__branch">main</span>
                </div>
                <div className="ui-term__screen" data-term-screen="">
                  <div className="ui-term__track" data-term-track="">
                    <div className="ui-term__ln ui-term__cmd">
                      <span className="ui-term__cwd">
                        ~/<span className="ui-term__up">shorya/</span>pipelines
                      </span>
                      <span className="ui-term__sig">$</span>
                      <span className="ui-term__typed" data-term-cmd="">
                        pytest --bench
                      </span>
                    </div>
                    <div className="ui-term__ln ui-term__meter" data-term-out="" data-term-meter="">
                      <span className="ui-term__bar" style={{ ["--p" as string]: 1 }}>
                        <i />
                      </span>
                      <span className="ui-term__count" data-term-count="">
                        4 of 4 suites
                      </span>
                    </div>
                    <div className="ui-term__ln ui-term__log" data-term-out="" data-term-step="">
                      <svg className="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
                      </svg>
                      <span className="ui-term__path">vision/resnet_eval.py</span>
                      <span className="ui-term__n">98.4% acc</span>
                      <span className="ui-term__t">45ms</span>
                    </div>
                    <div className="ui-term__ln ui-term__log" data-term-out="" data-term-step="">
                      <svg className="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
                      </svg>
                      <span className="ui-term__path">churn/xgboost_auc.py</span>
                      <span className="ui-term__n">0.925 auc</span>
                      <span className="ui-term__t">312ms</span>
                    </div>
                    <div className="ui-term__ln ui-term__log" data-term-out="" data-term-step="">
                      <svg className="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
                      </svg>
                      <span className="ui-term__path">fraud/isolation_stream.py</span>
                      <span className="ui-term__n">94.2% prec</span>
                      <span className="ui-term__t">12ms</span>
                    </div>
                    <div className="ui-term__ln ui-term__log" data-term-out="" data-term-step="">
                      <svg className="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
                      </svg>
                      <span className="ui-term__path">socket/pool_stress.java</span>
                      <span className="ui-term__n">10K conns</span>
                      <span className="ui-term__t">1.8ms</span>
                    </div>
                    <div className="ui-term__ln ui-term__gap" data-term-out="" aria-hidden="true" />
                    <div className="ui-term__ln ui-term__sum" data-term-out="">
                      <span className="ui-term__key">Suites</span>
                      <span className="ui-term__val">4 passed</span>
                      <span className="ui-term__dim">(4)</span>
                    </div>
                    <div className="ui-term__ln ui-term__done" data-term-out="" data-term-done="">
                      <span className="ui-term__ok">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="m4.5 8.3 2.4 2.4 4.6-5" />
                        </svg>
                      </span>
                      <b>Verified</b>
                      <span className="ui-term__dim">in 1.42s</span>
                    </div>
                    <div className="ui-term__ln ui-term__cmd" data-term-next="">
                      <span className="ui-term__cwd">
                        ~/<span className="ui-term__up">shorya/</span>pipelines
                      </span>
                      <span className="ui-term__sig">$</span>
                      <span className="ui-term__typed" />
                      <i className="ui-term__caret" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <article
        className="card card--open m-nolift span-6"
        data-seq="card"
        style={{ ["--seq-d" as string]: "220ms" }}
      >
        <h3>End-to-End Analytics Topology</h3>
        <p>
          Connecting warehouse ingestion, PyTorch inference, FastAPI services, and live decision interfaces.
        </p>
        <div className="panel">
          <div
            className="dg"
            data-diagram={PIPELINE_DIAGRAM}
            data-icon-base={`${basePath}/assets/icons/`}
          />
        </div>
      </article>
    </div>
  );
}

