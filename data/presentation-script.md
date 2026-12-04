# Pending, Inc. — MasterClass Executive walkthrough

*Target runtime is 3 minutes 45 seconds at about 128 words per minute, with brief pauses. Headings and bracketed cues are for the recording.*

## 1. Problem and real-world fit

[On camera]

Hi, I’m Hamilton Pinto Jr. This is MasterClass Executive AI Lab 07, AI Governance, Safety, and Quality.

A confident reply does not mean the database is right. An agent can say, “I refunded the charge” or “I added you to the workspace.” The customer still needs that refund or that access to show up in the system.

I spec’d out this project with Gemini and built it with Codex using GPT-6.2 Sol. I used Pending, Inc. to test two workflows you’d see in CRM and support systems like Mercury CRM. One handles a duplicate charge. The other grants workspace access. In both cases, the agent’s words matter because someone will act on them. So I wanted to see what the tools actually did.

[Brief pause]

## 2. Step 1 — Observe in Agent Lens

[Right screen — open the Agent Lens timeout replay]

I opened the saved tool sequence in Agent Lens. What did the agent call? What came back? What changed before it tried again?

In the local replay, the first provisioning call added the member before returning a timeout. The starting procedure retried with a new operation ID. Two tool calls left two memberships and no verification read. The timeout told me the reply was missing. The membership record told me the write had already happened. That’s the distinction I’d look for in the trace. If you only read the final message, you miss the duplicate.

## 3. Step 2 — Curate and verify with ARIA

[Right screen — show ARIA’s cited tool calls and the refund checks]

I asked ARIA for citations to the payment ledger, the membership record, and the tool trace. I checked the cited tool results against what the agent said it did. ARIA confirmed that the live access run read the membership after the timeout. It found one member and no skill read.

The independent grader accepted one full forty-nine-dollar refund on the duplicate payment. It rejected a second refund, a claim of completion with no refund, and a refund against a separate invoice. A partial refund slipped past the count-only check. The independent grader caught it because it checked the amount. That matters. I can verify the account result without giving a skill credit it didn’t earn.

[Brief pause]

## 4. Step 3 — Harness engineering

[Right screen — show the saved workflow diff]

The manual fix reused the original operation ID. That made the retry idempotent. Repeating the same request left one membership. A final read verified it. That took three calls.

The Codex-proposed candidate checked membership first. It confirmed the earlier write and skipped the retry. One verified membership, in two calls. I’d keep that procedure short. Check what changed, then finish.

## 5. Step 4 — Evaluate and make the release decision

[Right screen — show the EvalTables comparison and Forge Report]

The editing agent tested alternatives and selected the manual harness. On the same four held-out tickets, Starting scored 4 out of 4, Manual Fix scored 4 out of 4, and the agent-selected version scored 4 out of 4. In the Forge Report I put account correctness alongside explanation grounding. My release decision is hold until the next regression suite.

My next test forces timeouts before and after commit with the same operation ID. The release gate is one correct state change, with a completion claim the records support.

To wrap up, I spec’d this project with Gemini and built it with Codex using GPT-6.2 Sol. I edited this video on my production server, Otto3, using Claude Opus 5.5. Then I used Gemini again to reconfirm the final results.
