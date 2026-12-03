import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TasteRuntime from "@/components/TasteRuntime";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const geistSans = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist-sans",
  display: "swap",
  adjustFontFallback: false,
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Shorya Pratap Rathore: Data Analyst & Systems Engineer",
  description:
    "Predictive machine learning, SQL analytics, and high-concurrency Java and Python engineering by Shorya Pratap Rathore.",
  openGraph: {
    type: "website",
    title: "Shorya Pratap Rathore: Data Analyst & Systems Engineer",
    description:
      "Predictive machine learning, SQL analytics, and high-concurrency Java and Python engineering.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shorya Pratap Rathore: Data Analyst & Systems Engineer",
    description:
      "Predictive machine learning, SQL analytics, and high-concurrency Java and Python engineering.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-type="software"
      data-radius="soft"
      data-ground="sage"
      data-buttons="tonal"
      data-motion=""
      data-mode="dark"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="site-kind" content="software" />
        <meta name="page-type" content="software" />
        <meta name="theme-color" content="#0f0f0f" />
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('m-enter','mo-js');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500);`,
          }}
        />
        <link rel="icon" href={`${basePath}/favicon.svg`} type="image/svg+xml" />
        <link rel="stylesheet" href={`${basePath}/assets/system.css`} />
        <link rel="stylesheet" href={`${basePath}/assets/ui/cards.css`} />
        <link rel="stylesheet" href={`${basePath}/assets/motion/motion.css`} />
        <link rel="stylesheet" href={`${basePath}/assets/backgrounds/backgrounds.css`} />
        <link rel="stylesheet" href={`${basePath}/assets/layout/layout.css`} />
        <link rel="stylesheet" href={`${basePath}/assets/icons/icon.css`} />
        <link rel="stylesheet" href={`${basePath}/assets/ui/base.css`} />
        <link rel="stylesheet" href={`${basePath}/assets/ui/terminal-run/fragment.css`} />
        <link rel="stylesheet" href={`${basePath}/assets/ui/pipeline-board/fragment.css`} />
        <link rel="stylesheet" href={`${basePath}/assets/ui/stat/fragment.css`} />
        <link rel="stylesheet" href={`${basePath}/assets/ui/code/fragment.css`} />
        <link rel="stylesheet" href={`${basePath}/assets/diagrams/diagram.css`} />
        <style
          dangerouslySetInnerHTML={{
            __html: `:root {
  --p-bg: #0f0f0f; --p-surface: #1a1a1a; --p-ink: #ffffff; --p-muted: #8f8f8f;
  --p-accent: #dafa9c; --p-accent-ink: #0f0f0f; --p-action: #dafa9c; --p-action-ink: #0f0f0f;
  --p-inv-bg: #ffffff; --p-inv-surface: #ececec; --p-inv-ink: #0f0f0f; --p-inv-muted: #5f5f5f;
  --p-inv-accent: #0f0f0f; --p-inv-accent-ink: #ffffff; --p-inv-action: #0f0f0f; --p-inv-action-ink: #ffffff;
  --font-display: var(--font-geist-sans), system-ui, sans-serif;
  --font-text: var(--font-geist-sans), system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.045em;
  --ly-scale: 1;
}`,
          }}
        />
        <link rel="modulepreload" href={`${basePath}/assets/moments/moments.js`} />
        <link rel="modulepreload" href={`${basePath}/assets/moments/lib.js`} />
        <link rel="modulepreload" href={`${basePath}/assets/moments/pinned-chapters/moment.js`} />
        <link rel="modulepreload" href={`${basePath}/assets/moments/letters-assemble/moment.js`} />
      </head>
      <body>
        {children}
        <TasteRuntime />
      </body>
    </html>
  );
}
