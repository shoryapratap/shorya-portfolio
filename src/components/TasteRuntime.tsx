"use client";

import { useEffect } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function TasteRuntime() {
  useEffect(() => {
    let cancelled = false;
    let rafId = 0;
    let observer: IntersectionObserver | null = null;
    let scrollHandler: (() => void) | null = null;

    const root = document.documentElement;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isHeadless =
      /HeadlessChrome/.test(navigator.userAgent) && root.dataset.motion !== "live";

    const setupChoreography = () => {
      const seqEls = Array.from(document.querySelectorAll<HTMLElement>("[data-seq]"));
      const nav = document.querySelector<HTMLElement>("header.nav");
      const approach = document.getElementById("approach");

      if (isReduced || isHeadless) {
        seqEls.forEach((el) => el.classList.add("is-in"));
        approach?.classList.add("approach-settled");
        root.classList.add("seq-ready");
        return;
      }

      root.classList.add("seq-ready");

      const revealVisibleAndPassed = () => {
        const vh = window.innerHeight || 900;
        seqEls.forEach((el) => {
          if (el.classList.contains("is-in")) return;
          const rect = el.getBoundingClientRect();
          if (rect.top <= vh * 0.92) {
            el.classList.add("is-in");
          }
        });
      };

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.9) {
              entry.target.classList.add("is-in");
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      );

      seqEls.forEach((el) => observer?.observe(el));

      const updateScroll = () => {
        rafId = 0;
        const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        root.style.setProperty("--scroll-p", progress.toFixed(4));

        if (nav) {
          nav.classList.toggle("is-scrolled", window.scrollY > 24);
        }

        if (approach) {
          const rect = approach.getBoundingClientRect();
          const hold = Math.max(1, approach.offsetHeight - window.innerHeight);
          const settleProgress =
            window.innerWidth >= 1024 ? Math.min(1, Math.max(0, -rect.top / hold)) : 1;
          if (settleProgress >= 0.56 || rect.bottom < window.innerHeight * 0.6) {
            approach.classList.add("approach-settled");
          }
        }

        revealVisibleAndPassed();
      };

      scrollHandler = () => {
        if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
      };

      window.addEventListener("scroll", scrollHandler, { passive: true });
      window.addEventListener("resize", scrollHandler, { passive: true });
      updateScroll();
    };

    async function boot() {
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

      if (!cancelled) {
        setupChoreography();
      }

      return () => {
        window.clearTimeout(enterTimer);
        window.clearTimeout(safeTimer);
      };
    }

    const cleanupPromise = boot();
    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (scrollHandler) {
        window.removeEventListener("scroll", scrollHandler);
        window.removeEventListener("resize", scrollHandler);
      }
      observer?.disconnect();
      cleanupPromise?.then((fn) => fn?.());
    };
  }, []);

  return null;
}
