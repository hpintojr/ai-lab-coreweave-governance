import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pending, Inc. | Agent Governance Lab",
  description: "Hamilton Pinto Jr.’s MasterClass Executive walkthrough of agent governance, safety, and quality.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <div className="shell">
          <header className="topbar flex flex-wrap items-center justify-between gap-4">
            <Link className="brand" href="/">Pending, Inc. <span>AI Lab 07 · Agent Governance</span></Link>
            <nav aria-label="Portfolio" className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href="/">Walkthrough</Link>
              <Link href="/script">Recording script</Link>
              <a href="https://forge.coreweave.com/">Open Forge</a>
            </nav>
          </header>
          {children}
          <footer className="foot flex flex-wrap justify-between gap-3">
            <span>Hamilton Pinto Jr. · MasterClass Executive</span>
            <span>CoreWeave Forge AI Lab · December 3, 2026</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
