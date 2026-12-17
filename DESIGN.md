# Design brief
Audience: engineering hiring managers and enterprise decision-makers. First action: run a scenario and inspect its trace. Proof priorities: business problem, source-linked findings and approval controls. No fake production metrics or AI claims. 
Layout: portfolio and lab — readable content in a document-scroll single column with responsive side-by-side workbench panes (skipped: reference host unreachable); scroll owner: document; avoid nested scroll or fixed-width panels.
Palette follows existing portfolio's ink #0A1220, cream #FFF8F0, teal #1B5E54, rust #C46845, gold #D4A853; neutral surfaces and hairlines. System sans for interface, serif for display headline only. 4px spacing grid; responsive 320–1440. No borrowed component source, no remote assets.
State table:
| State | Visible | Next action | External requests | Never |
| --- | --- | --- | --- | --- |
| Ready | Scenario, fixtures, empty trace | Run analysis | None | Claim a model ran |
| Awaiting approval | Findings and read-only trace | Approve or reject (operator only) | None | Execute write |
| Viewer | Findings, disabled decisions | Switch role and restart | None | Approve or execute |
| Approved | Scoped action | Execute simulation | None | Claim external write |
| Rejected | Audit result, no writes | New run | None | Execute |
| Completed | Local action records and verification | New run | None | Replay same action |
| Invalid | Error message | Reset | None | Partial write |
Only immediate tonal hover/focus/press feedback; no motion-dependent state. 
