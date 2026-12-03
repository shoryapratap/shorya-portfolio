import React from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function Footer() {
  return (
    <>
      <footer className="footer closing footer--dark ic-dark" id="contact">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head" data-seq="head">
              <h2>Build reliable data systems together</h2>
              <p className="muted">
                Open to data analyst, ML engineering, and backend systems roles or technical collaborations.
              </p>
            </div>
            <a
              className="btn btn--primary btn--xl cta-sheen"
              data-seq="cta"
              style={{ ["--seq-d" as string]: "130ms" }}
              href="mailto:shoryaprataprathore28@gmail.com"
            >
              Email me
            </a>
          </div>

          <div className="closing__links" data-seq="card" style={{ ["--seq-d" as string]: "220ms" }}>
            <div className="grid">
              <div className="span-4">
                <a className="footer__mark" href="#top">
                  Shorya Pratap Rathore
                </a>
                <p className="footer__lede muted" style={{ marginTop: "var(--s-3)" }}>
                  Data analyst and systems engineer building predictive models and concurrent software.
                </p>
              </div>

              <div className="footer__col span-2 start-6">
                <h3>Sections</h3>
                <ul>
                  <li>
                    <a href="#top">Overview</a>
                  </li>
                  <li>
                    <a href="#metrics">Telemetry</a>
                  </li>
                  <li>
                    <a href="#projects">Case studies</a>
                  </li>
                  <li>
                    <a href="#archive">Workbench</a>
                  </li>
                </ul>
              </div>

              <div className="footer__col span-3">
                <h3>Engineering</h3>
                <ul>
                  <li>
                    <a href="#approach">Approach</a>
                  </li>
                  <li>
                    <a href="#stack">Tech stack</a>
                  </li>
                  <li>
                    <a
                      href="https://leetcode.com/u/shorya28/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LeetCode (@shorya28)
                    </a>
                  </li>
                </ul>
              </div>

              <div className="footer__col span-2">
                <h3>Connect</h3>
                <ul>
                  <li>
                    <a href="mailto:shoryaprataprathore28@gmail.com">Direct email</a>
                  </li>
                  <li>
                    <a
                      href="https://www.linkedin.com/in/shorya-pratap-rathore-720519352"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/shoryapratap"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="footer__legal">
              <span>© 2026 Shorya Pratap Rathore</span>
              <span>Product names and logos are trademarks of their owners</span>
              <div className="socials">
                <a
                  href="https://github.com/shoryapratap"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                >
                  <img
                    className="ic ic-16 ic-ink"
                    src={`${basePath}/assets/icons/github.svg`}
                    alt="GitHub"
                    width={16}
                    height={16}
                    loading="lazy"
                  />
                </a>
                <a
                  href="https://www.linkedin.com/in/shorya-pratap-rathore-720519352"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <img
                    className="ic ic-16"
                    src={`${basePath}/assets/icons/linkedin.svg`}
                    alt="LinkedIn"
                    width={16}
                    height={16}
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <nav className="actionbar" aria-label="Primary mobile actions">
        <a className="btn btn--primary" href="mailto:shoryaprataprathore28@gmail.com">
          Email me
        </a>
      </nav>
    </>
  );
}
