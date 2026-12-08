---
slug: "graviola"
name: "Graviola"
description: "People search, contact data, and authorized outreach for AI workflows"
seoTitle: "Graviola MCP for AI People Search and Recruiting"
seoDescription: "Connect AI assistants to Graviola for professional people search, available contact data, candidate sourcing, and authorized outreach through MCP."
agentSummary: "Graviola gives an AI assistant an MCP connection to search professional profiles, review candidate information, and use available contact data in recruiting or B2B workflows. OAuth connects a workspace, and the documented setup recommends starting with read-only access before enabling broader actions. Review the current workspace permissions, plan limits, and data-use requirements before running searches or outreach."
category: "specialized-search-discovery-engines"
tags:
  - "mcp"
  - "people-search"
  - "recruiting"
  - "contact-data"
websiteUrl: "https://graviola.dev"
githubUrl: "https://github.com/heuv-technologies/graviola"
pricing: "freemium"
classification: "agent-enabling"
entityType: "web-api"
developerName: "Heuv Technologies"
docsUrl: "https://graviola.dev/docs/connect-your-ai"
pricingUrl: "https://graviola.dev/product"
interfaces:
  - "MCP"
  - "REST API"
deploymentModes:
  - "hosted"
evidenceSources:
  - title: "Connect Graviola MCP to AI clients"
    url: "https://graviola.dev/docs/connect-your-ai"
    claim: "Graviola documents an MCP endpoint and setup instructions for Codex, ChatGPT, Claude, Cursor, Cline, GitHub Copilot, and other AI clients, including OAuth and workspace permission guidance."
    accessedAt: "2026-12-08"
    sourceType: "official-documentation"
  - title: "Graviola product and pricing"
    url: "https://graviola.dev/product"
    claim: "The official product page lists Free at US$0; Pro at US$40 per workspace/month billed monthly or US$348 per workspace/year (US$29/month equivalent) billed yearly; Enterprise is a custom annual contract."
    accessedAt: "2026-12-08"
    sourceType: "official-pricing"
classificationRationaleMd: "Graviola provides a hosted people-search and contact-data service through MCP and REST interfaces that an AI assistant can use in recruiting and B2B workflows; it is an agent-enabling data service, not an autonomous agent runtime."
inclusionRationaleMd: "The product documentation describes an MCP endpoint for AI clients and concrete workflows for finding and reviewing professional profiles. This provides an agent-facing path to structured people discovery beyond generic web search."
bestForMd: "AI-assisted recruiting and B2B research workflows that need to search professional profiles and use available contact data with workspace-scoped permissions."
notBestForMd: "Teams looking for an autonomous agent runtime, a general web search engine, or a guarantee that every profile includes contact data."
limitationsMd: "Available data, actions, and usage depend on workspace permissions and plan limits. The documentation recommends starting with read-only access; broader searches, contact reveals, or outreach require appropriate authorization and may consume plan allowances."
unknownsMd: "The reviewed first-party sources do not establish independently verified coverage, freshness, or match-accuracy benchmarks for the people data."
verificationLevel: "documentation-reviewed"
---

Graviola is a hosted people-search and contact-data service from Heuv Technologies. Its MCP and REST interfaces let AI assistants use professional profile discovery in recruiting and B2B workflows. The official documentation covers client setup, OAuth, workspace permissions, and access scopes.

## Agent workflows

- Search for professional profiles using an AI client connected to the Graviola MCP endpoint.
- Review candidate information and available contact details within the selected workspace's permissions.
- Use authorized outreach workflows where enabled, while respecting workspace controls and plan limits.

## Pricing

- Free: US$0.
- Pro: US$40 per workspace/month when billed monthly, or US$348 per workspace/year (US$29/month equivalent) when billed yearly.
- Enterprise: custom annual contract.

Check the product page for current plan limits and allowances.

## Setup and safeguards

The official connection guide documents setup for Codex, ChatGPT, Claude, Cursor, Cline, GitHub Copilot, and other clients. It recommends confirming the workspace and beginning with read-only access before using search, contact-reveal, or outreach actions.
