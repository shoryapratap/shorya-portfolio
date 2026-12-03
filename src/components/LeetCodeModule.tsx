import React from "react";

interface LeetCodeStats {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  activeDays: number;
  maxStreak: number;
  categories: {
    name: string;
    count: number;
  }[];
}

export default function LeetCodeModule() {
  const stats: LeetCodeStats = {
    totalSolved: 37,
    easySolved: 27,
    mediumSolved: 10,
    hardSolved: 0,
    activeDays: 24,
    maxStreak: 2,
    categories: [
      { name: "Arrays & Hashing", count: 18 },
      { name: "Stacks & Queues", count: 8 },
      { name: "Binary Search", count: 6 },
      { name: "Sorting & Greedy", count: 5 },
    ],
  };

  const maxCat = Math.max(...stats.categories.map((c) => c.count), 1);

  return (
    <article
      className="card m-nolift span-6 telemetry-card"
      data-seq="card"
      style={{ ["--seq-d" as string]: "210ms" }}
    >
      <div className="telemetry-card__head">
        <div className="telemetry-card__title">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M14.5 4.5 7 12l7.5 7.5M10.5 16.5h7"
              stroke="#FFA116"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <h3>LeetCode Problem Solving</h3>
        </div>
        <a
          href="https://leetcode.com/u/shorya28/"
          target="_blank"
          rel="noopener noreferrer"
          className="link t-small mono"
        >
          @shorya28
        </a>
      </div>

      <div className="telemetry-card__stats">
        <div className="telemetry-stat">
          <span className="telemetry-stat__num" data-m-count="">
            {stats.totalSolved}
          </span>
          <span className="telemetry-stat__label">
            Total ({stats.easySolved}E · {stats.mediumSolved}M · {stats.hardSolved}H)
          </span>
        </div>
        <div className="telemetry-stat">
          <span className="telemetry-stat__num" data-m-count="">
            {stats.activeDays}
          </span>
          <span className="telemetry-stat__label">Active days</span>
        </div>
        <div className="telemetry-stat">
          <span className="telemetry-stat__num" data-m-count="">
            {stats.maxStreak}
          </span>
          <span className="telemetry-stat__label">Day streak</span>
        </div>
      </div>

      <div className="telemetry-bars">
        {stats.categories.map((cat, idx) => (
          <div
            key={cat.name}
            className="telemetry-bar-row"
            data-seq="bar"
            style={{ ["--seq-d" as string]: `${300 + idx * 90}ms` }}
          >
            <span>{cat.name}</span>
            <span className="mono muted">{cat.count} solved</span>
            <span className="telemetry-bar-track" aria-hidden="true">
              <span
                className="telemetry-bar-fill"
                style={{ width: `${Math.round((cat.count / maxCat) * 100)}%` }}
              />
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}
