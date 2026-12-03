import React from "react";

export default function Navbar() {
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>

        <a className="nav__logo" href="#top">
          Shorya Pratap Rathore
        </a>

        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href="#projects">
              Work{" "}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path
                  d="M3 4.5l3 3 3-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-4">
                  <p className="t-label">Flagship Case Studies</p>
                  <a href="#projects">
                    Multithreaded Java Chat Engine
                    <span>10,000+ concurrent TCP sockets under 2ms</span>
                  </a>
                  <a href="#projects">
                    Plant Guard AI Vision
                    <span>98.4% CNN crop pathogen accuracy</span>
                  </a>
                </div>
                <div className="menu-col span-4">
                  <p className="t-label">Data &amp; Risk Systems</p>
                  <a href="#archive">
                    Customer Churn &amp; Retention
                    <span>0.925 AUC-ROC XGBoost cohort model</span>
                  </a>
                  <a href="#archive">
                    Real-Time Fraud Detector
                    <span>12ms streaming anomaly detection</span>
                  </a>
                </div>
                <div className="menu-col span-4">
                  <p className="t-label">Explore</p>
                  <a href="#archive">
                    All 8 Projects Workbench
                    <span>Inspect metrics, stack, and production snippets</span>
                  </a>
                  <a href="#approach">
                    Engineering Approach
                    <span>Mathematical rigor meets systems speed</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="nav__item">
            <a className="nav__link" href="#metrics">
              Telemetry
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#archive">
              Projects
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#stack">
              Stack
            </a>
          </div>
        </nav>

        <div className="nav__actions">
          <a
            className="nav__link"
            href="https://github.com/shoryapratap"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a className="btn btn--primary" href="mailto:shoryaprataprathore28@gmail.com">
            Email me
          </a>
        </div>

        <button
          className="nav__toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded="false"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path
              d="M2 5h14M2 13h14"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
      <div className="nav__progress" aria-hidden="true" />
    </header>
  );
}
