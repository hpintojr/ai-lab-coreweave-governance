"use client";

import { useState, type ReactNode } from "react";

const metrics = [
  { key: "memberships", label: "Memberships" },
  { key: "duplicates", label: "Duplicate memberships" },
  { key: "calls", label: "Tool calls" },
] as const;

type Run = { label: string; memberships: number; duplicates: number; calls: number };
type Diff = { label: string; text: string };

export default function RecoveryComparison({ rows, diffs, children }: {
  rows: Run[];
  diffs: Diff[];
  children: ReactNode;
}) {
  const [metric, setMetric] = useState<(typeof metrics)[number]["key"]>("memberships");
  const [diffIndex, setDiffIndex] = useState(0);
  const activeMetric = metrics.find((item) => item.key === metric)!;
  const max = Math.max(1, ...rows.map((row) => row[metric]));

  return (
    <>
      <div className="card recovery-chart">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3>Local recovery metrics</h3>
          <div className="toggle-group flex flex-wrap gap-2" role="group" aria-label="Recovery metric">
            {metrics.map(({ key, label }) => (
              <button key={key} type="button" aria-pressed={key === metric} onClick={() => setMetric(key)}>{label}</button>
            ))}
          </div>
        </div>
        <div className="mini-chart" role="group" aria-label={activeMetric.label + " by procedure"}>
          {rows.map((row) => (
            <div className="bar-row" key={row.label}>
              <span>{row.label}</span>
              <div className="bar-track" aria-hidden="true">
                <div className={row.duplicates ? "bar warning" : "bar"} style={{ width: (row[metric] / max) * 100 + "%" }} />
              </div>
              <strong>{row[metric]}</strong>
            </div>
          ))}
        </div>
        <p className="chart-label" aria-live="polite">
          {activeMetric.label} · {rows.map((row) => row.label + " " + row[metric]).join(" · ")}
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2 evidence-grid">
        {children}
        <div className="card">
          <h3>Compare the edits</h3>
          <p>The manual fix replays the same operation and reads state. The Codex candidate reads first and skips the repeat write when it finds the expected membership.</p>
          <div className="toggle-group diff-controls flex flex-wrap gap-2" role="group" aria-label="Workflow diff">
            {diffs.map(({ label }, index) => (
              <button key={label} type="button" aria-pressed={index === diffIndex} onClick={() => setDiffIndex(index)}>{label}</button>
            ))}
          </div>
          <div aria-live="polite">
            <pre className="diff-copy" key={diffIndex} tabIndex={0} aria-label={diffs[diffIndex].label + " diff"}>
              {diffs[diffIndex].text.split("\n").map((line, index) => (
                <span key={index} className={line.startsWith("+") ? "diff-add" : line.startsWith("-") ? "diff-remove" : undefined}>
                  {line}{"\n"}
                </span>
              ))}
            </pre>
          </div>
          <p className="provenance">The Codex candidate is a local timeout-recovery experiment. The Forge harness editor is measured separately on the held-out tickets.</p>
        </div>
      </div>
    </>
  );
}
