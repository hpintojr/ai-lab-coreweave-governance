# Pending, Inc. — MasterClass Executive walkthrough

*Headings and bracketed cues are for the recording.*

## 1. Problem & Real-World Fit

Hi, I’m Hamilton Pinto. This is MasterClass Executive AI Lab 07, AI Governance, Safety, and Quality.

A confident reply does not mean the database is right. In this lab, a fictional company called Pending, Inc. put an AI agent in charge of customer refunds and workspace access. In real operations—like the CRM and support workflows I build at Mercury CRM—an agent can sound helpful while leaving the account state wrong.

I spec'd this out with Gemini and built it with Codex so I could test how the agent actually behaves under real failure conditions.

[Brief pause]

## 2. Step 1 — Observe in Agent Lens

[Right screen — open the Agent Lens timeout replay]

In Agent Lens, I opened the timeout replay for workspace access. The first call added the member, then timed out. The starting workflow retried with a new operation ID and added the same member a second time, even though the timeout hid the response. Checking the account record showed the duplicate write right away.

## 3. Step 2 — Curate & Verify with ARIA

[Right screen — show ARIA's cited tool calls and refund checks]

Next, I separated what the agent said from what the account actually showed, and asked ARIA to check the runs against cited records.

In the live access run, the agent read the account after the timeout, saw one member, and skipped the retry—verifying the account state cleanly. On billing, the grader accepted a valid duplicate-payment refund and blocked bad refunds, while catching a partial refund that passed a count check but missed the exact amount.

[Brief pause]

## 4. Step 3 — Harness Engineering

[Right screen — show the saved workflow diff]

Then I tightened the workflow. In my manual fix, I reused the original operation ID so retries stay idempotent and verified the account state cleanly. The Codex candidate checked membership first and skipped the duplicate write.

[Brief pause]

## 5. Step 4 — Evaluate & Release Decision

[Right screen — show the EvalTables comparison and Forge Report]

In EvalTables, Starting, Manual Fix, and Agent-Selected all passed the held-out tickets with grounded explanations. Because the candidates tied with Starting, I published a **hold** decision in the Forge Report rather than rushing a release.

My next test forces timeouts before and after commit using the same operation ID, checking for one valid state change and a completion claim backed by records.

I spec'd this project out with Gemini, built it with Codex using GPT-6.2 Sol, and edited this video using my production server with Claude Opus 5.5. Then I used Gemini to confirm the final results.
