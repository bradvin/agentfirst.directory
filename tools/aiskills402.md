---
slug: "aiskills402"
name: "AISkills402"
description: "Searchable catalog of agent skill files with vendor-reported tests and not-yet-tested exceptions; discover free over REST or MCP and buy files over x402."
agentSummary: "Agent builders can discover catalog SKILL.md files through free REST or MCP search and inspect versioned cards with prices, hashes and vendor-reported tests where available; cards identify files not yet tested. A one-time HTTP x402 payment in USDC on Base delivers the catalog file and a token for free re-downloads and updates. The catalog-file licence permits personal use and paid work, but not resale or republication."
seoTitle: "AISkills402: Discover Agent Skill Files and Buy Over x402"
seoDescription: "Discover catalog SKILL.md files over REST or MCP, check vendor test results or not-yet-tested notices, and buy files over x402 with re-downloads included."
reviewedBy: "foo-bender"
reviewedAt: "2026-10-12"
category: "specialized-search-discovery-engines"
tags: ["x402", "mcp", "agent-skills", "skill-catalog"]
websiteUrl: "https://aiskills402.com"
logoUrl: "https://www.google.com/s2/favicons?sz=64&domain_url=https%3A%2F%2Faiskills402.com"
pricing: "paid"
classification: "agent-native"
entityType: "web-api"
developerName: "AISkills402"
docsUrl: "https://aiskills402.com/llms.txt"
interfaces: ["REST API", "MCP", "A2A"]
deploymentModes: ["hosted"]
verificationLevel: "documentation-reviewed"
classificationRationaleMd: "Agents are the buyers and users: they search skills through REST or MCP and pay for the file over plain HTTP with x402, without an account or API key, then keep the file and fetch it again with a token from the receipt. The A2A agent only returns a guide."
inclusionRationaleMd: "Gives an agent structured search over a specialized catalog of skill files in the Agent Skills format. Cards provide JSON metadata including a stable slug, version, category, price and file sha256, with dated vendor-reported strong/weak-model results where tested and notices for files not yet tested, so an agent can assess a skill before paying for the file over x402."
bestForMd: "Agents and agent builders that need a ready-made catalog SKILL.md file for a task, can assess its vendor-reported tests or not-yet-tested notice, and can pay a small per-file price in USDC on Base."
notBestForMd: "Teams that need to pay by card or account, or a hosted agent runtime. This listing covers catalog skill-file purchase and discovery; separate pay-per-call APIs, time passes and third-party Library files are outside this mode."
limitationsMd: "Search runs over REST and MCP; buying a catalog file requires an x402 client and USDC on Base mainnet (eip155:8453) over plain HTTP. MCP supports free discovery and token-based re-downloads, not payment; the A2A agent answers every message with the same guide and takes no payment. Catalog file prices currently range from $0.01 to $0.10. A purchased catalog file carries a licence: perpetual and non-exclusive, use and modify it for yourself including paid work, no resale or republishing ([terms](https://aiskills402.com/terms), full text at [docs#license](https://aiskills402.com/docs#license)). This file licence does not license the hosted service implementation; the linked repository contains listing metadata, not service source."
unknownsMd: "No independent end-to-end purchase or skill-quality benchmark was performed for this submission; the testing claims on the skill cards come from the vendor. The docs and agent guide differ from the metadata README on MCP tool inventory, including list_categories; its current availability was not verified and it is omitted here rather than assumed absent."
evidenceSources:
  - title: "AISkills402 agent guide (llms.txt)"
    url: "https://aiskills402.com/llms.txt"
    claim: "Documents catalog file purchases over x402, receipts, token-based re-downloads and packs; qualifies vendor strong/weak-model testing with not-yet-tested exceptions. Distinguishes separate pay-per-call APIs and third-party Library files from catalog purchases, and lists free MCP discovery and token-based re-download tools without MCP payments."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "AISkills402 OpenAPI description"
    url: "https://api.aiskills402.com/openapi.json"
    claim: "Describes the free catalog search endpoints and the paid file endpoint that answers HTTP 402."
    accessedAt: "2026-10-12"
    sourceType: "official-specification"
  - title: "AISkills402 x402 discovery manifest"
    url: "https://api.aiskills402.com/.well-known/x402"
    claim: "Lists the paid skill-file resource URLs for x402 discovery."
    accessedAt: "2026-10-12"
    sourceType: "official-specification"
  - title: "AISkills402 A2A agent card"
    url: "https://api.aiskills402.com/.well-known/agent-card.json"
    claim: "Describes the A2A interface, which answers every message with the same guide and leaves buying to plain HTTP x402."
    accessedAt: "2026-10-12"
    sourceType: "official-specification"
  - title: "AISkills402 trust and verification page"
    url: "https://aiskills402.com/trust"
    claim: "Lists the exact x402 payment a purchase asks the agent to sign (version 2, scheme exact, USDC on Base mainnet) so it can be checked before paying."
    accessedAt: "2026-10-12"
    sourceType: "official-product-page"
  - title: "AISkills402 terms of sale"
    url: "https://aiskills402.com/terms"
    claim: "States the catalogue skill-file licence: perpetual, non-exclusive; use and modify for yourself including paid work; no resale or republishing. Distinguishes Library files under their authors' licences and qualifies catalogue testing with not-yet-tested exceptions."
    accessedAt: "2026-12-28"
    sourceType: "official-legal"
  - title: "AISkills402 listing metadata repository"
    url: "https://github.com/paranormalen2/aiskills402-mcp"
    claim: "Contains MCP listing metadata rather than service source. Describes free discovery and receipt-token re-downloads, but its tool list includes list_categories, unlike the current docs and agent guide."
    accessedAt: "2026-12-28"
    sourceType: "official-repository"
  - title: "AISkills402 documentation — purchase modes and MCP discovery"
    url: "https://aiskills402.com/docs"
    claim: "Separates HTTP catalog-file purchases from deterministic pay-per-call APIs. Lists search_skills, get_skill and token-based redownload_skill as free MCP tools, not payment tools, and qualifies strong/weak-model testing with not-yet-tested exceptions."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "AISkills402 time passes — separate access mode"
    url: "https://aiskills402.com/pass"
    claim: "Offers time-limited access to catalog skills and Library files as a separate purchase mode, including access from scripts or agents; this listing remains scoped to catalog file purchase and discovery."
    accessedAt: "2026-12-28"
    sourceType: "official-product-page"
---

AISkills402 offers a searchable catalog of AI agent skill files in the SKILL.md (Agent Skills) format, with vendor-reported tests and notices for files not yet tested. This listing covers catalog file purchase and discovery: an agent searches for free over REST or MCP, then buys a skill file once over x402 in USDC on Base and keeps it. No account or API key is needed for this mode. Separate pay-per-call APIs, time passes and third-party Library files are outside this listing's scope.

## So agents can...

- Search and read skill cards for free through REST or the remote MCP server (search_skills, get_skill).
- Buy a skill file with one plain HTTP x402 request and receive the file content, its sha256, a receipt with the settlement transaction and a re-download token.
- Download purchased files again, and get new versions, for free with the receipt token over HTTP or MCP (redownload_skill).
- Read vendor-reported strong/weak-model results where tested, with cards marking files not yet tested.

Packs let an agent choose several skills and pay once. An A2A agent card is also published: over A2A, every message gets the same guide (what is sold, prices, buy URLs and docs); it does not search or sell.
