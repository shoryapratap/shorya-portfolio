import Navbar from "@/components/Navbar";
import GitHubModule from "@/components/GitHubModule";
import LeetCodeModule from "@/components/LeetCodeModule";
import CapabilitiesRow from "@/components/CapabilitiesRow";
import PinnedProjects from "@/components/PinnedProjects";
import ProjectShowcaseContainer from "@/components/ProjectShowcaseContainer";
import TechStackModule from "@/components/TechStackModule";
import Footer from "@/components/Footer";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="top">
        {/* 01. HERO — Prism refraction WebGL shader + studio portrait + entrance choreography */}
        <section className="hero hero--split" data-enter="" aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero-split">
              <div className="hero-copy span-6">
                <p className="hero-notice">
                  <strong>Data Analyst</strong> &amp; Systems Engineer
                </p>

                <h1 id="hero-h">Shorya Pratap Rathore</h1>

                <p className="t-lead">
                  Transforms complex datasets and high-concurrency pipelines into predictive models and fast, legible interfaces.
                </p>

                <div className="btn-row">
                  <a className="btn btn--primary" href="mailto:shoryaprataprathore28@gmail.com">
                    Email me
                    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                      <path className="m-arrow__stem" d="M1 6h8" />
                      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                    </svg>
                  </a>
                  <a className="btn btn--secondary" href="#projects">
                    View case studies
                  </a>
                </div>

                <dl className="hero-facts">
                  <div>
                    <dt>Systems shipped</dt>
                    <dd>
                      <span data-m-count="">8</span> projects
                    </dd>
                  </div>
                  <div>
                    <dt>Concurrency</dt>
                    <dd>
                      <span data-m-count="">10,000</span>+ sockets
                    </dd>
                  </div>
                  <div>
                    <dt>Vision model</dt>
                    <dd>
                      <span data-m-count="">98.4</span>% ResNet-50
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="hero-visual hero__media span-6 start-7">
                <img
                  className="hero__portrait"
                  src={`${basePath}/profile.webp`}
                  alt="Shorya Pratap Rathore"
                  width={900}
                  height={1350}
                  fetchPriority="high"
                />
                <div className="ly-float">
                  <div className="ly-float__row">
                    <span className="ly-live">Active</span>
                    <span className="mono">SQL · Python · Java</span>
                  </div>
                  <div className="ly-float__title">Data Science &amp; Systems</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02. LIVE ENGINEERING TELEMETRY */}
        <section
          className="section"
          id="metrics"
          style={{ ["--h" as string]: 1, ["--hm" as string]: 2 }}
        >
          <div className="wrap">
            <div className="section-head" data-seq="head">
              <h2>Live coding telemetry</h2>
              <p className="muted">
                Repository activity and algorithmic problem solving across GitHub and LeetCode.
              </p>
            </div>
            <div className="grid fill">
              <GitHubModule />
              <LeetCodeModule />
            </div>
          </div>
        </section>

        {/* 03. SYSTEMS VERIFICATION & ARCHITECTURE */}
        <section
          className="section"
          id="capabilities"
          data-screen="free"
          style={{ ["--h" as string]: 1, ["--hm" as string]: 2 }}
        >
          <div className="wrap">
            <div className="section-head" data-seq="head">
              <h2>Pipeline checks and topology</h2>
              <p className="muted">
                Automated test suites paired with end-to-end analytics and warehouse connectivity.
              </p>
            </div>
            <CapabilitiesRow />
          </div>
        </section>

        {/* 03. FLAGSHIP CASE STUDIES — Pinned sticky scroll moment */}
        <PinnedProjects />

        {/* 04. ALL 8 PROJECTS INTERACTIVE WORKBENCH */}
        <ProjectShowcaseContainer />

        {/* 05. KINETIC STATEMENT — Inverse contrast with letters-assemble moment */}
        <section
          className="section ground-inverse"
          id="approach"
          data-screen="free"
          data-moment="letters-assemble"
          data-moment-opts='{"spread": 0.65, "pin": true}'
          style={{ ["--h" as string]: 1 }}
        >
          <div className="wrap">
            <h2 className="mo-la__type">Math, code, and clarity.</h2>
            <p className="mo-la__sub" data-seq="approach-sub">
              From 250K-row PostgreSQL cohort pipelines and PyTorch vision classifiers to sub-2ms Java socket servers, every decision is backed by verifiable numbers.
            </p>

            <div className="grid approach-pillars">
              <div
                className="approach-pillar span-4"
                data-seq="approach-pillar"
                style={{ ["--seq-d" as string]: "0ms" }}
              >
                <span className="t-label muted">01 · Statistical Modeling</span>
                <h3>Cohort &amp; Risk Analytics</h3>
                <p>
                  XGBoost attrition scoring, Cox survival analysis, and 100,000-path Monte Carlo Value-at-Risk simulations.
                </p>
              </div>
              <div
                className="approach-pillar span-4"
                data-seq="approach-pillar"
                style={{ ["--seq-d" as string]: "95ms" }}
              >
                <span className="t-label muted">02 · High-Concurrency Systems</span>
                <h3>Low-Latency Backends</h3>
                <p>
                  Zero-dependency Java TCP thread pools and asynchronous FastAPI endpoints built for sub-15ms event loops.
                </p>
              </div>
              <div
                className="approach-pillar span-4"
                data-seq="approach-pillar"
                style={{ ["--seq-d" as string]: "190ms" }}
              >
                <span className="t-label muted">03 · Automated Warehousing</span>
                <h3>Orchestrated ETL Flows</h3>
                <p>
                  Airflow DAGs, star-schema PostgreSQL warehouses, and Great Expectations validation gates at 50K records/sec.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 06. CORE TECHNICAL STACK */}
        <TechStackModule />
      </main>

      {/* 07. FOOTER & CONTACT */}
      <Footer />
    </>
  );
}
