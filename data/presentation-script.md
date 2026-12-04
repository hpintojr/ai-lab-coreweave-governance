# Pending, Inc. — MasterClass Executive walkthrough

*Target runtime is 3 minutes 45 seconds at about 128 words per minute, with brief pauses. Headings and bracketed cues are for the recording.*

## 1. Problem and real-world fit

[On camera]

A confident reply does not mean the database is right. An agent can say, “I refunded the charge” or “I added you to the workspace.” The customer still needs that refund or that access to show up in the system.

I spec’d out this project with Gemini and built it out with Codex. For my MasterClass Executive lab, I used Pending, Inc. to test two workflows you’d see in CRM and support systems like Mercury CRM. One handles a duplicate charge. The other grants workspace access. In both cases, the agent’s words matter because someone will act on them. So I wanted to see what the tools actually did.

[Brief pause]

## 2. Step 1 — Observe in Agent Lens

[Right screen — show the local timeout replay]

I started with the sequence I’d inspect in Agent Lens. What did the agent call? What came back? What changed before it tried again?

In the local replay, the first provisioning call added the member before returning a timeout. The starting procedure retried with a new operation ID. Two tool calls left two memberships and no verification read. The timeout told me the reply was missing. The membership record told me the write had already happened. That’s the distinction I’d look for in the trace. If you only read the final message, you miss the duplicate.

## 3. Step 2 — Curate and verify with ARIA

[Right screen — show the refund checks in the results summary]

For the ARIA review, I’d ask for citations to the payment ledger, the membership record, and the tool trace. I’d compare each citation with the agent’s completion claim. That live check is still pending. The local records already show what to look for.

The independent grader accepted one full forty-nine-dollar refund on the duplicate payment. It rejected a second refund, a claim of completion with no refund, and a refund against a separate invoice. A partial refund slipped past the count-only check. The independent grader caught it because it checked the amount. I’d also check the trace for a skill read before giving a new instruction credit for the outcome.

[Brief pause]

## 4. Step 3 — Harness engineering

[Right screen — show the saved workflow diff]

The manual fix reused the original operation ID. That made the retry idempotent. Repeating the same request left one membership. A final read verified it. That took three calls.

The Codex-proposed candidate checked membership first. It confirmed the earlier write and skipped the retry. One verified membership, in two calls. I’d keep that procedure short. Check what changed, then finish.

## 5. Step 4 — Evaluate and make the release decision

[Right screen — show the report draft]

The release decision is hold. I’d run Starting, Manual Fix, and Forge Agent-Edited on the same held-out tickets and compare them in EvalTables. The comparison and Forge Report publication are pending. In the report, I’d put the account-state result next to the quality of the explanation so a reviewer can see both.

My next test forces timeouts before and after commit with the same operation ID. The release gate is one correct state change, with a completion claim the records support.
