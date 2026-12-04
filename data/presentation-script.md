# Pending, Inc. — MasterClass Executive walkthrough

*Target runtime is about three and a half minutes at a steady pace, including the screen changes. Headings and bracketed cues are for the recording.*

## 1. Problem and real-world fit

[On camera]

Hi, I’m Hamilton Pinto Jr. This is MasterClass Executive AI Lab 07, AI Governance, Safety, and Quality.

A confident reply does not mean the database is right. In this lab, a fictional company called Pending, Inc. puts an AI agent in charge of duplicate refunds and workspace access. I wanted to see whether the agent’s reply matched what actually changed in the account.

[Brief pause]

## 2. Step 1 — Observe in Agent Lens

[Right screen — open the Agent Lens timeout replay]

In Agent Lens, I opened the scripted timeout replay. The first call added the member, then returned a timeout. The starting procedure retried with a new operation ID. That second call added the same member again. The timeout meant the response was missing. The account record showed that the first write had already gone through.

## 3. Step 2 — Curate and verify with ARIA

[Right screen — show ARIA’s cited tool calls and the refund checks]

I asked ARIA to check the live starting runs against the saved records. In the live access run, the agent read the account after the timeout and found one member, so it skipped the retry. The trace showed the verification read. It showed no skill read.

For billing, the independent grader accepted one full forty-nine-dollar refund on the duplicate payment. It rejected a second refund, a claim of completion without a refund, and a refund against a different invoice. A partial refund passed the count-only check. The independent grader caught it by checking the amount.

[Brief pause]

## 4. Step 3 — Harness engineering

[Right screen — show the saved workflow diff]

In the replay, my manual fix reused the original operation ID. That made the retry idempotent. It left one membership, and a final read verified it in three calls overall. The local Codex candidate read membership first and skipped the repeat write. It verified the same result in two calls.

## 5. Step 4 — Evaluate and make the release decision

[Right screen — show the EvalTables comparison and Forge Report]

The Forge editing agent tested alternatives and kept the manual harness. In EvalTables, Starting, Manual Fix, and Agent-Selected each passed all four held-out tickets. A separate judge rated all four explanations grounded for each version.

I published a hold decision in the Forge Report because the candidates tied with Starting. My next test forces timeouts before and after commit using the same operation ID. I’ll check for one correct state change and a completion claim the records support.

I spec’d this project with Gemini and built it with Codex using GPT-6.2 Sol. I edited this video on my production server, Otto3, using Claude Opus 5.5. Then I used Gemini to reconfirm the final results.
