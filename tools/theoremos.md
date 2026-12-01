---
slug: "theoremos"
name: "TheoremOS"
description: "Open-source orchestration for Lean 4 mathematical research agents"
category: "orchestrators"
tags:
  - "lean4"
  - "mathematical-research"
  - "formal-verification"
  - "multi-agent"
websiteUrl: "https://theoremos.top/en/"
githubUrl: "https://github.com/HuggingMath/theorem-os"
pricing: "open-source"
classification: "agent-native"
entityType: "software-source-code"
developerName: "WestlakeNLP, Westlake University"
docsUrl: "https://github.com/HuggingMath/theorem-os/blob/80ef5c6bc50e564c7f8fe1ffae67c2d256dd6ed1/docs/codex-skill-runtime.md"
licenseUrl: "https://github.com/HuggingMath/theorem-os/blob/80ef5c6bc50e564c7f8fe1ffae67c2d256dd6ed1/LICENSE"
interfaces:
  - "CLI"
  - "Browser workbench"
deploymentModes:
  - "local CLI"
  - "self-hosted workbench"
  - "hosted beta"
evidenceSources:
  - title: "TheoremOS English README"
    url: "https://github.com/HuggingMath/theorem-os/blob/80ef5c6bc50e564c7f8fe1ffae67c2d256dd6ed1/README_EN.md"
    claim: "The repository documents the modular runtime, CLI, independent whole-problem Lean acceptance and a starter replay without a model key. It distinguishes the runtime license from the separate proof archive's terms."
    accessedAt: "2026-12-01"
    sourceType: "official-repository"
  - title: "TheoremOS Codex skill runtime"
    url: "https://github.com/HuggingMath/theorem-os/blob/80ef5c6bc50e564c7f8fe1ffae67c2d256dd6ed1/docs/codex-skill-runtime.md"
    claim: "In the native Codex team path, the lead assigns concrete gaps to members with separate workspaces. The host records source commits and research artifacts, checks deliveries after writers stop, and independently checks the integrated proof of the original goals."
    accessedAt: "2026-12-01"
    sourceType: "official-documentation"
  - title: "TheoremOS workbench and beta access"
    url: "https://theoremos.top/en/"
    claim: "The project offers a public replay and documents an allowlisted hosted beta that requires a model provider key for new research runs. Model charges are billed by the provider."
    accessedAt: "2026-12-01"
    sourceType: "official-product-page"
  - title: "TheoremOS workbench and runtime license"
    url: "https://github.com/HuggingMath/theorem-os/blob/80ef5c6bc50e564c7f8fe1ffae67c2d256dd6ed1/LICENSE"
    claim: "The listed workbench and runtime repository is licensed under the GNU AGPL version 3 only."
    accessedAt: "2026-12-01"
    sourceType: "official-license"
verificationLevel: "documentation-reviewed"
classificationRationaleMd: "The runtime coordinates proof work across agent assignments, keeps each native team member's workspace separate, records versioned partial results, and independently checks the integrated proof."
bestForMd: "Researchers and agent builders coordinating Lean proof work that needs a record of assignments, source revisions and verification results."
limitationsMd: "The public browser example replays saved results. New research runs require a model backend; the hosted beta also requires approved access. Lean checks the frozen formal statement. Correspondence with the original informal question is reviewed separately."
unknownsMd: "This listing is based on project documentation. Live multi-agent performance and isolation were not independently tested for the submission."
---

TheoremOS provides a runtime for assigning pieces of a mathematical proof to agents and checking how their work fits together. In the native Codex team workflow, members work in separate workspaces. The lead can inspect a fixed delivery before adopting it. The host runs a separate Lean check on the integrated source against the original formal goals.

## So agents can...

- Assign open lemmas or research questions to team members and resume work from saved assignments.
- Inspect a peer's source commit and check results before adopting a lemma.
- Submit an integrated proof for an independent whole-problem Lean check.

The [public practice replay](https://app.theoremos.top/practice.html?lang=en) shows proof repair and saved verification records without an account.
