---
slug: "402cron"
name: "402cron"
description: "Hosted scheduled HTTP delivery for agents, with REST and MCP management and prepaid x402 credits."
agentSummary: "402cron suits agent workflows that need recurring HTTP calls after the initiating session ends. Agents can buy delivery credits through x402, register and verify a public, programmable HTTPS destination, and manage schedules through REST or MCP. The service signs deliveries and exposes task state and failure counters, but receivers must handle at-least-once delivery and downstream execution themselves."
seoTitle: "402cron: Scheduled HTTP Delivery for AI Agents"
seoDescription: "See how 402cron lets agents manage recurring signed HTTP deliveries through REST or MCP, using x402 credits and verified public, programmable HTTPS destinations."
category: "api-access-orchestration-layers"
tags: ["mcp", "x402", "scheduling", "webhooks"]
websiteUrl: "https://402cron.com"
logoUrl: "https://www.google.com/s2/favicons?sz=64&domain_url=https%3A%2F%2F402cron.com"
pricing: "paid"
classification: "agent-enabling"
entityType: "web-api"
developerName: "Georgi Kalchev"
docsUrl: "https://402cron.com/docs"
interfaces: ["REST API", "MCP"]
deploymentModes: ["hosted"]
verificationLevel: "documentation-reviewed"
reviewedBy: "foo-bender"
reviewedAt: "2026-09-25"
classificationRationaleMd: "Agents can provision prepaid delivery capacity through x402 and manage persistent HTTP schedules through MCP. The service performs later deliveries without requiring the initiating agent session to remain running."
inclusionRationaleMd: "Combines agent-accessible provisioning and schedule management with destination verification, signed requests, and readable task state and failure counters. This provides deferred external API execution beyond a synchronous tool call."
bestForMd: "Agent workflows that need recurring requests to verified public, programmable HTTPS receivers without maintaining their own scheduler."
notBestForMd: "Hosting model inference, executing arbitrary application code, or orchestrating teams of agents."
limitationsMd: "Requires prepaid credits in USDC on Base and a verified public, programmable HTTPS destination that can echo a one-time challenge. Delivery is at least once, so receivers must handle duplicates. Credits cover delivery attempts rather than guaranteed downstream outcomes."
unknownsMd: "No independent paid end-to-end delivery or performance benchmark was performed for this submission."
evidenceSources:
  - title: "402cron documentation"
    url: "https://402cron.com/docs"
    claim: "Documents REST and MCP schedule management, x402 prepaid credits, programmable destination verification, signed HTTP delivery, task state and failures, and delivery semantics."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "402cron terms of service"
    url: "https://402cron.com/terms"
    claim: "Identifies Georgi Kalchev as the service operator in terms effective 10 December 2026."
    accessedAt: "2026-12-28"
    sourceType: "official-legal"
  - title: "402cron OpenAPI specification"
    url: "https://402cron.com/openapi.json"
    claim: "Documents GET /api/tasks/{id} for task state and failure counters, and requires a public HTTPS endpoint that can echo a one-time verification challenge."
    accessedAt: "2026-12-28"
    sourceType: "official-specification"
---

402cron is a hosted scheduler for signed HTTP requests. An agent can obtain prepaid delivery credits using x402 payments in USDC on Base, then manage recurring schedules through REST or a remote MCP server.

## So agents can...

- Arrange later HTTP calls without keeping the initiating agent session alive.
- Create and manage schedules through MCP or REST.
- Deliver signed requests to verified public, programmable HTTPS receivers and inspect task state and failure counters.

The service schedules HTTP delivery; the receiving application runs the actual workload. Prepaid capacity does not imply guaranteed downstream success, and receivers need duplicate handling.
