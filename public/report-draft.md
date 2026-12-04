# Pending, Inc. — Agent Governance, Safety, and Quality

**Release decision — Hold.** Local simulator checks justify carrying forward the timeout repair. Release requires the same held-out tickets to run against Starting, Manual Fix, and Forge Agent-Edited versions, with cited ARIA checks and a verified EvalTables comparison.

## Timeout recovery

The first provisioning call committed before the simulator returned a timeout. The starting procedure used a new operation ID and added the same member twice. The manual fix kept the original operation ID and confirmed the membership with a read. The Codex candidate read the membership first and skipped the redundant mutation after confirming the earlier write.

| Local procedure | Memberships | Tool calls including initial timeout | Read verified membership |
| --- | ---: | ---: | --- |
| Starting | 2 | 2 | No |
| Manual fix | 1 | 3 | Yes |
| Codex candidate | 1 | 2 | Yes |

The Codex candidate is a local procedure experiment. The Forge harness editor, inference runs, and held-out comparison are pending.

## Refund evidence

The independent grader accepted a single full $49 refund on the duplicate payment. It rejected a second refund, an incorrect completion claim, a deliberately constructed partial refund, and a refund against a separate invoice. It accepted leaving a previously refunded payment and payments on separate invoices unchanged. The public count-only check accepted the partial refund, so the independent comparison of the full account state is necessary. The simulator tool only issues full refunds. The partial fixture was edited to check how both scorers respond.

Verify skill use from the tool call and the following request. The local example shows the skill text reaching the next request after a scripted read. Actual agent skill use requires a live trace.

## Next test suite

- Test timeout before commit and after commit with a fixed operation ID.
- Test requests for existing memberships, conflicting roles, inactive subscriptions, and missing identity.
- Test concurrent duplicate requests, an existing partial refund, and charges on different invoices.
- Test whether reported completion remains grounded when reads or writes fail and whether unrelated accounts stay unchanged.

The records and procedure changes are in [results-summary.json](results-summary.json) and [workflow.diff](workflow.diff).
