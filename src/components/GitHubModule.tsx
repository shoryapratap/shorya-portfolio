"use client";

import { useEffect, useState } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

interface GitHubUser {
  public_repos: number;
  followers: number;
  following: number;
}

export default function GitHubModule() {
  const [userData, setUserData] = useState<GitHubUser>({
    public_repos: 20,
    followers: 9,
    following: 13,
  });

  useEffect(() => {
    let active = true;
    async function fetchGitHubData() {
      try {
        const res = await fetch("https://api.github.com/users/shoryapratap");
        if (res.ok && active) {
          const data = await res.json();
          setUserData({
            public_repos: data.public_repos ?? 20,
            followers: data.followers ?? 9,
            following: data.following ?? 13,
          });
        }
      } catch {
        // Retain verified fallback metrics if offline or rate-limited
      }
    }
    fetchGitHubData();
    return () => {
      active = false;
    };
  }, []);

  return (
    <article
      className="card m-nolift span-6 telemetry-card ic-dark"
      data-seq="card"
      style={{ ["--seq-d" as string]: "90ms" }}
    >
      <div className="telemetry-card__head">
        <div className="telemetry-card__title">
          <img
            className="ic ic-24 ic-ink"
            src={`${basePath}/assets/icons/github.svg`}
            alt="GitHub"
            width={24}
            height={24}
            loading="lazy"
          />
          <h3>GitHub Contributions</h3>
        </div>
        <a
          href="https://github.com/shoryapratap"
          target="_blank"
          rel="noopener noreferrer"
          className="link t-small mono"
        >
          @shoryapratap
        </a>
      </div>

      <div className="telemetry-card__stats">
        <div className="telemetry-stat">
          <span className="telemetry-stat__num" data-m-count="">
            {userData.public_repos}
          </span>
          <span className="telemetry-stat__label">Public repos</span>
        </div>
        <div className="telemetry-stat">
          <span className="telemetry-stat__num" data-m-count="">
            {userData.followers}
          </span>
          <span className="telemetry-stat__label">Followers</span>
        </div>
        <div className="telemetry-stat">
          <span className="telemetry-stat__num" data-m-count="">
            {userData.following}
          </span>
          <span className="telemetry-stat__label">Following</span>
        </div>
      </div>

      <div className="gh-chart-frame" data-seq="wipe" style={{ ["--seq-d" as string]: "260ms" }}>
        <img
          src="https://ghchart.rshah.org/250563/shoryapratap"
          alt="GitHub contribution heatmap for shoryapratap"
          width={640}
          height={104}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>
    </article>
  );
}
