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
websiteUrl: "https://theoremos.huggingmath.com/en/"
githubUrl: "https://github.com/HuggingMath/theorem-os-harness"
pricing: "open-source"
classification: "agent-native"
entityType: "software-source-code"
developerName: "WestlakeNLP, Westlake University"
docsUrl: "https://github.com/HuggingMath/theorem-os-harness/blob/e3f683b988f9765678ff10520e524460aa7507d7/docs/codex-skill-runtime.md"
licenseUrl: "https://github.com/HuggingMath/theorem-os-harness/blob/e3f683b988f9765678ff10520e524460aa7507d7/LICENSE"
interfaces:
  - "CLI"
  - "Browser workbench"
deploymentModes:
  - "local CLI"
  - "self-hosted workbench"
  - "hosted beta"
evidenceSources:
  - title: "TheoremOS English README"
    url: "https://github.com/HuggingMath/theorem-os-harness/blob/e3f683b988f9765678ff10520e524460aa7507d7/README.md"
    claim: "The repository documents the modular runtime, CLI, independent whole-problem Lean acceptance and a starter replay without a model key. It distinguishes the runtime license from the separate proof archive's terms."
    accessedAt: "2026-12-31"
    sourceType: "official-repository"
  - title: "TheoremOS Codex skill runtime"
    url: "https://github.com/HuggingMath/theorem-os-harness/blob/e3f683b988f9765678ff10520e524460aa7507d7/docs/codex-skill-runtime.md"
    claim: "The lead assigns one writer per file in a shared checkout. Members can test ideas in separate scratch files. After the writers stop, the host checks the combined proof against the original goals."
    accessedAt: "2026-12-31"
    sourceType: "official-documentation"
  - title: "TheoremOS workbench and beta access"
    url: "https://theoremos.huggingmath.com/en/"
    claim: "The project offers a public replay and documents an allowlisted hosted beta that requires a model provider key for new research runs. Model charges are billed by the provider."
    accessedAt: "2026-12-31"
    sourceType: "official-product-page"
  - title: "TheoremOS workbench and runtime license"
    url: "https://github.com/HuggingMath/theorem-os-harness/blob/e3f683b988f9765678ff10520e524460aa7507d7/LICENSE"
    claim: "The listed workbench and runtime repository is licensed under the GNU AGPL version 3 only."
    accessedAt: "2026-12-31"
    sourceType: "official-license"
verificationLevel: "documentation-reviewed"
classificationRationaleMd: "Agents divide proof work in a shared checkout, exchange results and submit their combined proof for independent Lean checks."
bestForMd: "Researchers and agent builders coordinating Lean proof work that needs a record of assignments, source revisions and verification results."
limitationsMd: "The public browser example replays saved results. New research runs require a model backend; the hosted beta also requires approved access. Lean checks the frozen formal statement. Correspondence with the original informal question is reviewed separately."
unknownsMd: "This listing is based on project documentation. The submission includes no independent benchmark of live agent performance."
---

TheoremOS provides a runtime for assigning pieces of a mathematical proof to agents and checking how their work fits together. Team members share a checkout. The lead coordinates edits so each proof file has at most one writer at a time. The host runs a separate Lean check on the integrated source against the original formal goals.

## So agents can...

- Assign open lemmas or research questions to team members and resume work from saved assignments.
- Test a candidate lemma in a scratch file and share Lean feedback with the team.
- Submit an integrated proof for an independent whole-problem Lean check.

The [public practice replay](https://app.huggingmath.com/practice.html?lang=en) shows proof repair and saved verification records without an account.
