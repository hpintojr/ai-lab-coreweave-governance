import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import CohortLogos from "../cohort-logos";
import Reader from "./reader";

export const metadata: Metadata = { title: "Recording script | Pending, Inc." };

export default function RecordingScript() {
  const source = readFileSync(path.join(process.cwd(), "data", "presentation-script.md"), "utf8");
  const parts = source.split(/^## /m).slice(1);

  return (
    <main id="main" className="script-page">
      <header className="hero script-hero">
        <div>
          <CohortLogos />
          <p className="eyebrow">AI LAB 05 <span>·</span> TELEPROMPTER</p>
          <h1>Recording script</h1>
          <p className="muted">About 3 minutes 45 seconds. Read the spoken text and use the screen cues to set up each shot.</p>
          <Link className="button secondary" href="/">Back to walkthrough</Link>
        </div>
      </header>
      <section className="card script-section" aria-label="Lab 05 recording">
        <h2>Watch the recording</h2>
        <p className="muted">The finished Lab 05 walkthrough, 3 minutes 45 seconds.</p>
        <video className="recording-video" controls preload="metadata" poster="/videos/MCX-Lab05-Agent-Governance-poster.jpg?v=a76ae301c7">
          <source src="/videos/MCX-Lab05-Agent-Governance-720p.mp4" type="video/mp4" />
          <track kind="captions" label="English" srcLang="en" src="/videos/MCX-Lab05-Agent-Governance.vtt" default />
          Your browser does not support the video tag. <a href="/videos/MCX-Lab05-Agent-Governance-720p.mp4">Download the recording (MP4)</a>.
        </video>
        <p className="muted"><a href="/videos/MCX-Lab05-Agent-Governance-720p.mp4" download>Download the recording (MP4)</a></p>
      </section>
      <Reader>
        {parts.map((part) => {
          const [title, ...lines] = part.split(/\r?\n/);
          return (
            <section className="card script-section" key={title}>
              <h2>{title}</h2>
              {lines.join("\n").trim().split(/\n\s*\n/).map((paragraph, index) => (
                <p key={index} className={paragraph.startsWith("[") ? "cue" : undefined}>
                  {paragraph.startsWith("[") ? paragraph.slice(1, -1) : paragraph.split(/(\*\*[^*]+\*\*)/).map((part, index) => (
                    index % 2 ? <strong key={index}>{part.slice(2, -2)}</strong> : part
                  ))}
                </p>
              ))}
            </section>
          );
        })}
      </Reader>
    </main>
  );
}
