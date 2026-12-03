"use client";

import { useEffect } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function TasteRuntime() {
  useEffect(() => {
    let cancelled = false;

    async function boot() {
      const root = document.documentElement;
      root.classList.add("m-enter", "mo-js");
      const enterTimer = window.setTimeout(() => root.classList.add("m-enter-done"), 700);
      const safeTimer = window.setTimeout(() => root.classList.add("mo-safe"), 2500);

      try {
        await import(/* webpackIgnore: true */ `${basePath}/assets/system.js`);
        if (cancelled) return;
        await import(/* webpackIgnore: true */ `${basePath}/assets/motion/motion.js`);
        if (cancelled) return;
        await import(/* webpackIgnore: true */ `${basePath}/assets/diagrams/mount.js`);
      } catch (err) {
        console.warn("TasteRuntime boot warning:", err);
      }

      return () => {
        window.clearTimeout(enterTimer);
        window.clearTimeout(safeTimer);
      };
    }

    const cleanupPromise = boot();
    return () => {
      cancelled = true;
      cleanupPromise?.then((fn) => fn?.());
    };
  }, []);

  return null;
}

