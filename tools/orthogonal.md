---
slug: "orthogonal"
name: "Orthogonal"
description: "API discovery and pay-per-call execution for AI agents"
category: "api-access-orchestration-layers"
tags:
  - "api-gateway"
  - "skills"
  - "discovery"
websiteUrl: "https://www.orthogonal.com"
pricing: "freemium"
classification: "agent-enabling"
entityType: "web-api"
developerName: "Orth Inc."
docsUrl: "https://docs.orthogonal.com/"
pricingUrl: "https://www.orthogonal.com/pricing"
interfaces:
  - "REST API"
  - "TypeScript SDK"
  - "MCP server"
  - "command-line interface"
  - "agent skills"
deploymentModes:
  - "hosted"
evidenceSources:
  - title: "Orthogonal documentation — unified agent API gateway"
    url: "https://www.orthogonal.com/docs"
    claim: "Orthogonal documents a hosted gateway for discovering and calling third-party APIs through one connection, with an account-key and credit-balance mode and MCP, CLI, and API access."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Orthogonal pricing — metered calls and free endpoints"
    url: "https://www.orthogonal.com/pricing"
    claim: "The pricing URL redirects to documentation describing fixed, request-based, response-based and free endpoint pricing, with prepaid account or organization credits and wallet payment options rather than subscription plans."
    accessedAt: "2026-12-28"
    sourceType: "official-pricing"
  - title: "Orthogonal pricing documentation — account credits and wallet modes"
    url: "https://www.orthogonal.com/docs/concepts/pricing"
    claim: "The pricing documentation describes prepaid credits, a one-time $5 agent-signup starter offer with email and phone checks and a one-per-phone limit, and no-account wallet payment paths. A free endpoint costs nothing; wallet payments for response-based endpoints pay the request's price without adjustment to the returned usage."
    accessedAt: "2026-12-28"
    sourceType: "official-pricing"
  - title: "Orthogonal homepage — multi-provider API catalogue"
    url: "https://www.orthogonal.com/"
    claim: "The homepage presents a multi-provider data and API catalogue, an account mode using one key and credits, pay-per-call access, and MCP, API and terminal connections."
    accessedAt: "2026-12-28"
    sourceType: "official-product-page"
  - title: "Orthogonal skills repository — supported agent clients"
    url: "https://github.com/orthogonal-sh/skills"
    claim: "The first-party skills repository provides installable integrations for agent clients including Codex, Claude Code, Cursor, Gemini CLI, GitHub Copilot, Windsurf, and OpenClaw."
    accessedAt: "2026-09-03"
    sourceType: "official-repository"
  - title: "Orthogonal terms — operator and third-party API model"
    url: "https://www.orthogonal.com/terms"
    claim: "The terms identify Orth Inc. as the operator, require an account and positive credit balance, assign credential security to users, and retain upstream availability, applicable provider terms and warranty limitations. Those general account requirements remain in tension with the documented no-account wallet mode."
    accessedAt: "2026-12-28"
    sourceType: "official-legal"
  - title: "Orthogonal payments — documented no-account wallet rails"
    url: "https://www.orthogonal.com/docs/payments"
    claim: "Payment documentation describes prepaid credits as the default and no-account stablecoin payment paths over x402, MPP and Nanopayments for payable APIs, without stating a contact gate. This is documentary support, not a live payment or refund test."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Orthogonal agent reference — interfaces, eligibility and verification scope"
    url: "https://www.orthogonal.com/skill.md"
    claim: "The agent reference documents CLI, MCP, TypeScript SDK and REST access, describes only some APIs as coming from verified publishers, and limits the one-time $5 starter credit to eligible accounts after email and phone verification; ineligible accounts can receive a key without the credit."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Orthogonal search documentation — vendor verification designation"
    url: "https://www.orthogonal.com/docs/api-reference/search"
    claim: "Search documentation describes natural-language API discovery and defines its verified field as whether an API is verified by Orthogonal, not an independent security or reliability guarantee."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
verificationLevel: "documentation-reviewed"
classificationRationaleMd: "Orthogonal does not supply the agent's planning loop; it gives existing agents a unified discovery, authentication, payment, and execution layer for external APIs, so it is agent-enabling."
bestForMd: "Agents and agent developers that need to discover and call third-party data or action APIs through one hosted integration, using prepaid account credits or documented wallet payment options."
limitationsMd: "Free endpoints cost nothing; paid calls use prepaid account or organization credits or supported wallet payment rails. For response-based endpoints, wallet payments use the request's price without adjustment to returned usage. Availability, results and applicable terms depend on upstream providers. Users remain responsible for credential security; endpoint coverage and pricing can change. Orthogonal's verification designation is not an independent security or reliability guarantee."
unknownsMd: "Actual starter-credit eligibility and onboarding offers were not checked in-product. Current documentation describes a conditional one-time $5 credit, not recurring free credits. Terms require an account and positive credit balance while pricing and payment docs describe free endpoints and no-account wallet access, including x402; the applicable mode-specific terms remain unresolved. Live payment, refund and client execution behavior was not tested."
logoUrl: "https://www.google.com/s2/favicons?sz=64&domain_url=https://www.orthogonal.com"
sortOrder: 10
---

Orthogonal gives agents a catalogue of third-party APIs and skills, with discovery and execution through a shared hosted integration and payment surface. Its documentation distinguishes free endpoints, paid calls using account or organization credits, and supported wallet payment paths.

## Features

- Agent-focused catalogue of APIs and skills; some publishers carry Orthogonal's verification designation
- SDK-based execution model for running partner APIs through a unified interface
- Broad partner network across data, search, scraping, enrichment, and workflow services
- Free endpoints alongside fixed, request-based and response-based paid pricing; prepaid-credit and documented no-account wallet paths, including x402, for payable APIs
- Agent-friendly onboarding that works with tools like OpenClaw, Claude Code, Codex, and Cursor

## So agents can...

- Discover capabilities dynamically instead of hardcoding every API integration up front
- Call many third-party services through one integration pattern instead of bespoke glue code
- Add paid backend capabilities on demand as plans get more complex or data needs change
