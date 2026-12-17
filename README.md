# Agentic Operations Lab

An original, dependency-free workflow simulator for enterprise agent systems. Examine synthetic records, run a deterministic analysis, review evidence, approve or reject a scoped action, and inspect the resulting local action records and audit trail.

This is a **personal demonstration**, not an employer system. It contains no proprietary source, internal business rules, customer records, live infrastructure access or external API credentials. No LLM is called: the planner and analyst use explicit rules so behavior is inspectable and reproducible.

## Try it

[**Launch the live demo →**](https://radmanded.github.io/agentic-ops-lab/) — no setup required.

Open `index.html` directly in your browser, or run:

```bash
npm run build
npm test
npm start
```

Visit http://localhost:8000 (Node 20+ and Python 3 for the optional static server). No installation or API key is required.

## Scenario walkthrough

| Scenario | Synthetic inputs | Evidence and action |
| --- | --- | --- |
| Renewal intelligence | Contract expiry and value | Identify agreements expiring within 60 days; simulate review follow-ups |
| Cloud security review | Public access, encryption flags | Explain policy findings; simulate remediation tickets |
| Network change review | Interface status and error rate | Flag interface anomalies; simulate change-review requests |

Select **Read-only viewer** and run a scenario to inspect the role restriction. Select **Operator**, run again, approve, and execute the simulation. Rejecting ends the run without writing action records.

## Reference architecture

```mermaid
flowchart LR
    U[Scenario and role] --> P[Planner]
    P --> T[Synthetic tool adapter]
    T --> A[Deterministic analysis]
    A --> G{Approval gate}
    G -->|Viewer or reject| R[Read-only / rejected]
    G -->|Operator approves| E[Simulated executor]
    E --> V[Verify results]
    V --> L[Local action records and audit trace]
```

The engine uses explicit state transitions; the interface does not permit executing from an unapproved or completed state. The simulated run role is not actual authentication. In production, authorization, durable idempotency, identity, audit integrity, isolation, and tool execution must be enforced server-side.

## Engineering decisions

- State-machine orchestration instead of a nondeterministic model in the baseline.
- Read-only data adapters and explicit scoped write confirmation.
- Original fictional fixtures and predictable rules for repeatable evaluation.
- Dependency-free browser runtime and Node built-in tests.
- Build from `template.html` and `engine.cjs`; the generated `index.html` can be opened without a server.

## Next iteration

Add a model-backed planner with a structured output contract and evaluation harness, MCP tool adapters to mock services, approval tokens, durable workflow persistence, server-side authorization and idempotent execution. Keep the deterministic baseline for regression tests and benchmark model behavior against it.

Built by Ruben Dedman · [Portfolio](https://rubendedman.com) · [GitHub](https://github.com/Radmanded)
