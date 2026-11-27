# Defect / Bug Report Template

| Field | Details |
|---|---|
| Bug ID | BUG-YYYY-NNN |
| Bug Title | Short, specific summary |
| Module | |
| Environment | OS, browser/version, viewport, app version |
| Preconditions | |
| Steps to Reproduce | Numbered, deterministic steps |
| Test Data | |
| Expected Result | |
| Actual Result | |
| Severity | Critical / High / Medium / Low |
| Priority | P1 / P2 / P3 / P4 |
| Status | New / Assigned / Open / Fixed / Ready for Retest / Reopened / Closed / Deferred |
| Evidence | Screenshot/video/log filename |

## Severity vs Priority
- **Severity** describes impact on the application or user. Critical means a major flow/system is unusable; High means important functionality is seriously affected; Medium means partial impact or workaround exists; Low means minor cosmetic/usability impact.
- **Priority** describes urgency/order for fixing. P1 is urgent, P2 high, P3 normal, P4 low.
- A typo may be Low severity but high priority if it appears on a public launch banner. A rare crash in a non-critical admin-only feature could be high severity but lower priority depending on release context.

## Defect life cycle
New → Assigned → Open/In Progress → Fixed → Ready for Retest → Closed. If the issue persists, move to Reopened and repeat. Some teams also use Rejected, Duplicate, Deferred or Cannot Reproduce.

## Professional reporting
Use a concise title, exact environment, minimal reproducible steps, one expected result and one observed actual result. Avoid blame and assumptions. Attach evidence and include test data while avoiding real personal information.

## Retesting a fix
Reproduce the original issue, verify the specific fix, record result, then run relevant regression tests. Close only after verification passes.

## Illustrative example reports — NOT actual discoveries
These are hypothetical examples to demonstrate report-writing format. They are not bugs found through testing.

### BUG-EX-001 — Cart count does not update after removing final item
- Module: Cart | Severity: Medium | Priority: P2 | Status: Illustrative
- Preconditions: One product is in cart.
- Steps: Open Cart → click Remove → inspect header count.
- Expected: Header count becomes 0.
- Hypothetical actual: Header count remains 1.
- Evidence: `example-only-cart-count.png` (not supplied; illustrative placeholder).

### BUG-EX-002 — Invalid phone number accepted at checkout
- Module: Checkout | Severity: High | Priority: P1 | Status: Illustrative
- Preconditions: Cart contains one product.
- Steps: Enter a 9-digit phone number and otherwise valid data → submit.
- Expected: Submission is blocked with validation message.
- Hypothetical actual: Order confirmation appears.
- Evidence: Illustrative only; no screenshot attached.

### BUG-EX-003 — Product cards overflow on narrow viewport
- Module: UI | Severity: Low | Priority: P3 | Status: Illustrative
- Preconditions: Browser viewport is 320 px wide.
- Steps: Open Shop → inspect product grid.
- Expected: Cards fit viewport without horizontal page scrolling.
- Hypothetical actual: Right edge of second card is clipped.
- Evidence: Illustrative only; no screenshot attached.
