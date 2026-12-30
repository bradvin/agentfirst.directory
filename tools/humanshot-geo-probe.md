---
slug: "humanshot-geo-probe"
name: "HumanShot GEO Probe"
description: "Hosted API for comparing ChatGPT web search answers and sources across South Korea, Japan, and the United States"
category: "marketing-seo"
tags:
  - "ai-visibility"
  - "geo"
  - "web-search"
  - "citations"
  - "x402"
websiteUrl: "https://humanshot.dev"
pricing: "paid"
classification: "agent-enabling"
entityType: "web-api"
verificationLevel: "documentation-reviewed"
developerName: "HumanShot"
docsUrl: "https://humanshot.dev/llms-full.txt"
interfaces:
  - "REST API"
  - "x402"
deploymentModes:
  - "hosted"
classificationRationaleMd: "The API supplies regional browser execution and structured answer and source data that an agent can collect and compare. Its public x402 payment flow lets a client obtain a quote and pay per search without an account."
bestForMd: "Agent-led GEO research that compares brand mentions, citations, and source links for the same prompt across target regions."
limitationsMd: "Each API call selects one region. Source metadata depends on what the ChatGPT website returns for that session and may be absent."
evidenceSources:
  - title: "HumanShot GEO Probe API reference"
    url: "https://humanshot.dev/llms-full.txt"
    claim: "The API documents regional browser execution, the answer and available source fields, and how to continue a session in its original region."
    accessedAt: "2026-11-30"
    sourceType: "official-documentation"
  - title: "HumanShot regional search API and pricing"
    url: "https://humanshot.dev/en/#api"
    claim: "POST /v1/chat accepts a region and costs 0.06 USDC per search using x402 v2 exact on Solana mainnet."
    accessedAt: "2026-11-30"
    sourceType: "official-documentation"
  - title: "HumanShot x402 discovery manifest"
    url: "https://humanshot.dev/.well-known/x402.json"
    claim: "The public manifest declares the paid POST endpoint and its Solana payment terms for programmatic discovery."
    accessedAt: "2026-11-30"
    sourceType: "official-specification"
---

HumanShot GEO Probe submits a prompt to the ChatGPT website from a browser in the selected region and returns the answer, available sources, and a session ID. The public route is `POST https://humanshot.dev/v1/chat`. An unsigned request returns the live x402 quote, and a search costs 0.06 USDC on Solana mainnet.

## So agents can...

- Run the same prompt from South Korea, Japan, and the United States in separate API calls, then compare the answers.
- Collect available citations and source links for review alongside regional brand mentions.
- Ask a follow-up in the original region using the returned session ID and the same paying wallet.
