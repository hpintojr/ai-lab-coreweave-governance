import Image from "next/image";
import Link from "next/link";
import ChapterNav from "./chapter-nav";
import results from "../data/results-summary.json";

const chapters = [
  { id: "problem", label: "Problem & Real-World Fit" },
  { id: "observe", label: "Observe" },
  { id: "verify", label: "Curate & Verify" },
  { id: "harden", label: "Govern & Harden" },
  { id: "release", label: "Evaluate & Release Decision" },
];

const simulator = results.local_simulator;
const live = results.live_forge as {
  status: string; run_ids: string[]; aria_turn_ids: string[];
  verified_links: Record<string, string>; report_url: string | null; metrics: Record<string, unknown> | null;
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

function Capture({ file, label }: { file: keyof typeof shots; label: string }) {
  const saved = shots[file] === "saved";
  return (
    <figure className="capture">
      <figcaption className="flex flex-wrap items-center justify-between gap-2">
        <strong>{label}</strong>
        <span className={saved ? "status" : "status pending"}>{saved ? "Saved evidence" : "Capture pending"}</span>
      </figcaption>
      {saved && (
        <a href={"/images/" + file} target="_blank" rel="noreferrer" aria-label={"Open full-size " + label}>
          <Image src={"/images/" + file} alt={label + ", saved workshop evidence"} width={1440} height={1000} />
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
          <p className="eyebrow">MASTERCLASS EXECUTIVE <span>/</span> COREWEAVE FORGE</p>
          <h1>Pending, Inc.<br /><span>Agent governance.</span></h1>
          <p className="hero-copy">A confident reply does not mean the database is right. Follow a refund and an access request from tool call to verified state.</p>
          <p className="byline">Hamilton Pinto Jr. · Spec’d with Gemini · Built with Codex</p>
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
              <article className="card"><h3>Skill and state</h3><p>The local handoff example records a scripted skill read. A live trace is needed to see whether the agent loaded the skill and carried its text into the next request.</p></article>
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
          <div className="grid gap-4 lg:grid-cols-2 evidence-grid">
            <Capture file="03-workflow-diff.png" label="Local workflow diff" />
            <div className="card">
              <h3>Compare the edits</h3>
              <p>The manual fix replays the same operation and then reads state. The Codex candidate reads first and skips the repeat write when it finds the expected membership.</p>
              <details><summary>Read the manual fix diff</summary><pre>{simulator.workflow_diffs.manual_fix}</pre></details>
              <details><summary>Read the Codex candidate diff</summary><pre>{simulator.workflow_diffs.codex_candidate}</pre></details>
              <p className="provenance">The Codex candidate is a local procedure experiment. Forge’s harness editor and held-out run are pending.</p>
            </div>
          </div>
        </div>
        <div>
          <p className="eyebrow">EVALTABLES / FORGE REPORT</p>
          <h2>Evaluate &amp; Release Decision</h2>
          <p className="lead">{results.release_decision}</p>
          <div className="grid gap-4 lg:grid-cols-2">
            <article className="card">
              <h3>Compare on the same held-out tickets</h3>
              <p>Compare Starting, Manual Fix, and Forge Agent-Edited using independent account-state scores and explanation grounding. Keep missing results visible.</p>
              <dl className="receipts">
                <dt>Project</dt><dd><code>{results.project}</code></dd>
                <dt>Forge run IDs</dt><dd>{live.run_ids.join(", ") || "Pending"}</dd>
                <dt>ARIA turn IDs</dt><dd>{live.aria_turn_ids.join(", ") || "Pending"}</dd>
                <dt>Verified Forge links</dt><dd>{Object.keys(live.verified_links).length ? Object.entries(live.verified_links).map(([label, url]) => <a className="block" key={label} href={url}>{label}</a>) : "Pending"}</dd>
                <dt>Forge Report</dt><dd>{live.report_url ? <a href={live.report_url}>Open published Forge Report</a> : <a href="/report-draft.md">Open local report draft</a>}</dd>
              </dl>
              {live.metrics && <pre>{JSON.stringify(live.metrics, null, 2)}</pre>}
            </article>
            <article className="card">
              <h3>Release gate and next tests</h3>
              <p>The test must show one correct state change and a completion claim the records support. Hosted notebooks and sandboxes were disabled for the lab account. Marimo ran locally with fictional records.</p>
              <ol className="next-tests">{results.next_test_suite.map((item) => <li key={item}>{item}</li>)}</ol>
              <p className="provenance">Live publication waits on Forge authentication and project access.</p>
            </article>
            <Capture file="04-eval-tables.png" label="EvalTables comparison" />
            <Capture file="05-forge-report.png" label="Published Forge Report" />
          </div>
        </div>
      </ChapterNav>
    </main>
  );
}
