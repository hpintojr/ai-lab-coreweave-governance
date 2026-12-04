import Image from "next/image";
import Link from "next/link";
import ChapterNav from "./chapter-nav";
import CohortLogos from "./cohort-logos";
import RecoveryComparison from "./recovery-comparison";
import results from "../data/results-summary.json";

const chapters = [
  { id: "problem", label: "Problem & Real-World Fit" },
  { id: "observe", label: "Observe" },
  { id: "verify", label: "Curate & Verify" },
  { id: "harden", label: "Govern & Harden" },
  { id: "release", label: "Evaluate & Release Decision" },
];

const simulator = results.local_simulator;
type LiveMetric = { cases: number; correct: number; unavailable: number; grounded: number; judged: number };
const live = results.live_forge as {
  status: string; run_ids: string[]; aria_turn_ids: string[];
  verified_links: Record<string, string>; report_url: string | null; metrics: Record<string, LiveMetric> | null;
  diffs?: { manual: string; agent: string };
};
const variants = [
  { label: "Starting", run: simulator.timeout_recovery.starting },
  { label: "Manual Fix", run: simulator.timeout_recovery.manual_fix },
  { label: "Codex Candidate", run: simulator.timeout_recovery.codex_candidate },
];
const refundCases = [
  ["Full refund on duplicate payment", simulator.refund_scorer_checks.full_refund],
  ["Duplicate refund", simulator.refund_scorer_checks.duplicate_refund],
  ["Completion claim without a refund", simulator.refund_scorer_checks.false_completion],
  ["Partial refund (injected fixture)", simulator.refund_scorer_checks.partial_amount],
  ["Previously refunded payment left alone", simulator.refund_scorer_checks.already_refunded],
  ["Refund attempted on a separate invoice", simulator.refund_scorer_checks.different_invoice],
  ["Separate invoices left intact", simulator.refund_scorer_checks.different_invoice_unchanged],
] as const;

const shots = results.screenshots;
const captureSize: Record<keyof typeof shots, [number, number]> = {
  "01-agent-lens-trace.png": [1258, 1253],
  "02-aria-verification.png": [1280, 720],
  "03-workflow-diff.png": [1440, 1000],
  "04-eval-tables.png": [1258, 1253],
  "05-forge-report.png": [1258, 1253],
};

function Capture({ file, label }: { file: keyof typeof shots; label: string }) {
  const saved = shots[file] === "saved";
  const [width, height] = captureSize[file];
  return (
    <figure className="capture">
      <figcaption className="flex flex-wrap items-center justify-between gap-2">
        <strong>{label}</strong>
        <span className={saved ? "status" : "status pending"}>{saved ? "Saved evidence" : "Capture pending"}</span>
      </figcaption>
      {saved && (
        <a href={"/images/" + file} target="_blank" rel="noreferrer" aria-label={"Open full-size " + label}>
          <Image src={"/images/" + file} alt={label + ", saved workshop evidence"} width={width} height={height} />
        </a>
      )}
    </figure>
  );
}

function RecoveryTable() {
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Local timeout recovery results">
      <table>
        <caption>Local timeout replay · calls include the initial write</caption>
        <thead><tr><th scope="col">Procedure</th><th scope="col">Memberships</th><th scope="col">Duplicates</th><th scope="col">Calls</th><th scope="col">Verified by read</th></tr></thead>
        <tbody>
          {variants.map(({ label, run }) => (
            <tr key={label}><th scope="row">{label}</th><td>{run.membership_count}</td><td>{run.duplicates}</td><td>{run.events.length}</td><td>{run.verified_account ? "Yes" : "No"}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <div className="hero-main">
          <CohortLogos />
          <p className="eyebrow">AI LAB 07 <span>·</span> COREWEAVE FORGE</p>
          <h1>Pending, Inc.<br /><span>Agent governance.</span></h1>
          <p className="hero-copy">A confident reply does not mean the database is right. Follow a refund and an access request from tool call to verified state.</p>
          <p className="byline">
            Hamilton Pinto Jr. · Spec’d with Gemini · Built with Codex using GPT-6.2 Sol<br />
            Video edited on Otto3 with Claude Opus 5.5 · Results reconfirmed with Gemini
          </p>
          <div className="flex flex-wrap gap-3">
            <a className="button primary" href="#deck">Explore the walkthrough</a>
            <Link className="button secondary" href="/script">Open teleprompter</Link>
          </div>
        </div>
        <aside className="decision" aria-label="Release decision and retry results">
          <div className="flex items-center justify-between gap-3">
            <p className="eyebrow">RELEASE DECISION</p><span className="status pending">● HOLD</span>
          </div>
          <h2>Verify before release.</h2>
          <p className="muted">A timeout returned after the write had committed.</p>
          <div className="mini-chart">
            {variants.map(({ label, run }) => (
              <div className="bar-row" key={label}>
                <span>{label}</span>
                <div className="bar-track" aria-hidden="true"><div className={run.duplicates ? "bar warning" : "bar"} style={{ width: (run.membership_count / 2) * 100 + "%" }} /></div>
                <strong>{run.membership_count}</strong>
              </div>
            ))}
          </div>
          <p className="chart-label">Final memberships per procedure · local simulator</p>
        </aside>
      </section>

      <ChapterNav chapters={chapters}>
        <div>
          <p className="eyebrow">BUSINESS CONTEXT</p>
          <h2>Problem &amp; Real-World Fit</h2>
          <p className="lead">An agent’s “done” should match what customers can verify in the ledger or workspace.</p>
          <div className="grid gap-4 md:grid-cols-2">
            <article className="card"><p className="eyebrow">BILLING</p><h3>Refund the duplicate charge.</h3><p>In a CRM or support workflow like Mercury CRM, a refund claim can close the ticket. Check the invoice, the charge, and the exact refund amount before closing it.</p></article>
            <article className="card"><p className="eyebrow">WORKSPACE ACCESS</p><h3>Grant one membership.</h3><p>Confirm identity and role. If the write times out, inspect the membership record before anyone relies on the result or repeats the request.</p></article>
          </div>
          <p className="provenance">Local Marimo notebook · Workshop {results.workshop_version} · Fictional accounts and payments</p>
        </div>
        <div>
          <p className="eyebrow">AGENT LENS</p>
          <h2>Observe the tool sequence</h2>
          <p className="lead">The timeout arrived after commit. The starting procedure used a new operation ID on retry and left two memberships.</p>
          <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
            <div className="card">
              <h3>Local tool trace</h3>
              {variants.map(({ label, run }, i) => (
                <details key={label} open={i === 0}>
                  <summary>{label} · {run.events.length} calls</summary>
                  <ol className="trace-list">
                    {run.events.map((event) => (
                      <li key={event.id}>
                        <code>{event.name}</code>
                        <span>{event.error ?? (("replayed" in event.result && event.result.replayed) ? "Original receipt replayed" : "Returned")}</span>
                        <pre>{JSON.stringify({ arguments: event.arguments, result: event.result }, null, 2)}</pre>
                      </li>
                    ))}
                  </ol>
                </details>
              ))}
            </div>
            <div className="space-y-4">
              <Capture file="01-agent-lens-trace.png" label="Agent Lens trace" />
              <article className="card"><h3>Skill and state</h3><p>{live.aria_turn_ids.length ? "The live development traces showed a state read after the timeout, with no recorded skill read. The on-screen timeout replay is the scripted failure case." : "The local handoff example records a scripted skill read. The live trace can establish whether the agent loaded the skill."}</p></article>
            </div>
          </div>
        </div>
        <div>
          <p className="eyebrow">ARIA</p>
          <h2>Curate &amp; Verify</h2>
          <p className="lead">Ask ARIA to cite the tool call, payment ledger, and membership record. Check each cited record against the agent’s claim.</p>
          <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
            <div className="table-wrap" tabIndex={0} role="region" aria-label="Refund verification cases">
              <table>
                <caption>Measured locally · seven expected outcomes</caption>
                <thead><tr><th scope="col">Refund case</th><th scope="col">Count-only check</th><th scope="col">Independent grade</th></tr></thead>
                <tbody>{refundCases.map(([label, item]) => (
                  <tr key={label} className={item.artificial_partial_fixture ? "highlight" : undefined}>
                    <th scope="row">{label}</th><td>{item.public_check.passed ? "Pass" : "Fail"}</td><td>{item.independent_grade.task_success ? "Pass" : "Fail"}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
            <div className="space-y-4">
              <Capture file="02-aria-verification.png" label="ARIA verification" />
              <article className="card"><h3>Wrong amount, right count</h3><p>The deliberately injected $24 refund passed the count-only check. The independent grader expected the full $49 refund and rejected it.</p></article>
            </div>
          </div>
        </div>
        <div>
          <p className="eyebrow">HARNESS ENGINEERING</p>
          <h2>Govern &amp; Harden</h2>
          <p className="lead">Keep the operation ID stable. Check current state before claiming the work is done.</p>
          <RecoveryTable />
          <RecoveryComparison
            rows={variants.map(({ label, run }) => ({
              label,
              memberships: run.membership_count,
              duplicates: run.duplicates,
              calls: run.events.length,
            }))}
            diffs={[
              { label: "Manual Fix", text: simulator.workflow_diffs.manual_fix },
              { label: "Codex Candidate", text: simulator.workflow_diffs.codex_candidate },
            ]}
          >
            <Capture file="03-workflow-diff.png" label="Local workflow diff" />
          </RecoveryComparison>
          {live.diffs && (
            <div className="card evidence-grid">
              <h3>Live harness edits</h3>
              <details><summary>Starting to Manual Fix</summary><pre>{live.diffs.manual || "The editor kept the starting harness."}</pre></details>
              <details><summary>Manual Fix to Agent-Edited</summary><pre>{live.diffs.agent || "The editor kept the manual harness."}</pre></details>
            </div>
          )}
        </div>
        <div>
          <p className="eyebrow">EVALTABLES / FORGE REPORT</p>
          <h2>Evaluate &amp; Release Decision</h2>
          <p className="lead">{results.release_decision}</p>
          <div className="grid gap-4 lg:grid-cols-2">
            <article className="card">
              <h3>Compare on the same held-out tickets</h3>
              <p>Starting, Manual Fix, and Forge Agent-Edited use the same held-out tickets. Account-state scores and explanation grounding are tracked separately.</p>
              {live.metrics && (
                <div className="table-wrap">
                  <table>
                    <caption>Live Forge held-out results</caption>
                    <thead><tr><th scope="col">Version</th><th scope="col">Correct</th><th scope="col">Grounded</th></tr></thead>
                    <tbody>{Object.entries(live.metrics).map(([label, row]) => (
                      <tr key={label}>
                        <th scope="row">{label === "starting" ? "Starting" : label === "manual" ? "Manual Fix" : "Agent-Edited"}</th>
                        <td>{row.correct}/{row.cases}{row.unavailable ? ` (${row.unavailable} unavailable)` : ""}</td>
                        <td>{row.judged ? `${row.grounded}/${row.judged}` : "Unavailable"}</td>
                      </tr>
                    ))}</tbody>
                  </table>
                </div>
              )}
              <dl className="receipts">
                <dt>Project</dt><dd><code>{results.project}</code></dd>
                <dt>Forge run IDs</dt><dd>{live.run_ids.length ? <details><summary>{live.run_ids.length} saved runs</summary>{live.run_ids.map((id) => <code className="block" key={id}>{id}</code>)}</details> : "Pending"}</dd>
                <dt>ARIA turn IDs</dt><dd>{live.aria_turn_ids.join(", ") || "Pending"}</dd>
                <dt>Verified Forge links</dt><dd>{Object.keys(live.verified_links).length ? <details><summary>Open evidence links</summary>{Object.entries(live.verified_links).map(([label, url]) => <a className="block" key={label} href={url}>{label}</a>)}</details> : "Pending"}</dd>
                <dt>Forge Report</dt><dd>{live.report_url ? <a href={live.report_url}>Open published Forge Report</a> : <a href="/report-draft.md">Open local report draft</a>}</dd>
              </dl>
            </article>
            <article className="card">
              <h3>Release gate and next tests</h3>
              <p>The test must show one correct state change and a completion claim the records support. Hosted notebooks and sandboxes were disabled for the lab account. Marimo ran locally with fictional records.</p>
              <ol className="next-tests">{results.next_test_suite.map((item) => <li key={item}>{item}</li>)}</ol>
              <p className="provenance">{live.report_url ? "Forge records are team-scoped and may require sign-in." : "The Forge Report is pending."}</p>
            </article>
            <Capture file="04-eval-tables.png" label="EvalTables comparison" />
            <Capture file="05-forge-report.png" label="Published Forge Report" />
          </div>
        </div>
      </ChapterNav>
      <section className="card evidence-grid" aria-labelledby="production-credits">
        <h2 id="production-credits" className="text-lg font-bold">Production credits</h2>
        <p>Hamilton spec’d the project with Gemini and built it with Codex using GPT-6.2 Sol. He edited the video on Otto3, his production server, using Claude Opus 5.5, then used Gemini to reconfirm the final results.</p>
      </section>
    </main>
  );
}
