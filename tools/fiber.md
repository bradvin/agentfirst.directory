---
slug: "fiber"
name: "Fiber"
description: "Search APIs for people, companies, jobs, and verified contacts"
category: "specialized-search-discovery-engines"
tags:
  - "search"
  - "people-data"
  - "company-data"
websiteUrl: "https://www.fiber.ai/integrations#apis"
pricing: "paid"
classification: "agent-enabling"
entityType: "service"
developerName: "Fiber AI"
docsUrl: "https://docs.fiber.ai/"
pricingUrl: "https://docs.fiber.ai/billing"
interfaces:
  - "REST API"
  - "MCP server"
  - "web dashboard"
  - "webhooks"
deploymentModes:
  - "hosted"
evidenceSources:
  - title: "Fiber AI documentation"
    url: "https://docs.fiber.ai/"
    claim: "Fiber documents hosted company and people search, contact enrichment, live enrichment, market intelligence, a dashboard, webhooks, and MCP access."
    accessedAt: "2026-09-03"
    sourceType: "official-documentation"
  - title: "Fiber billing and credits"
    url: "https://docs.fiber.ai/billing"
    claim: "Fiber uses credit-based, primarily per-result pricing and identifies response chargeInfo as the authoritative charge for an operation."
    accessedAt: "2026-09-03"
    sourceType: "official-pricing"
  - title: "Fiber structured search"
    url: "https://docs.fiber.ai/search"
    claim: "Indexed search has separate structured company, people, job-posting and combined company/people surfaces, with filters including funding, technologies, employer history and job-posting signals."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Fiber natural-language search"
    url: "https://docs.fiber.ai/search/agentic-search"
    claim: "Natural-language list search returns companies or people, not job-posting results; parsedParams records interpretation, unsupportedFilters identifies dropped clauses, and first-page autoLoosenings identifies relaxed constraints."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Fiber job-posting search"
    url: "https://docs.fiber.ai/search/job-search"
    claim: "Job-posting search and count use structured searchParams for open-role records; candidate retrieval from a job description is separately directed to natural-language people search."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Fiber MCP Core operation discovery"
    url: "https://docs.fiber.ai/build/mcp"
    claim: "Core keeps the agent tool list small with meta-tools for intent-ranked operation discovery, per-operation schemas and calls by operationId."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Fiber live-fetch freshness and fallback"
    url: "https://docs.fiber.ai/linkedin/live-fetch"
    claim: "Live profile and company fetch are distinct from indexed search; unavailable live retrieval can return cached data with advice, so a successful response is not a guarantee of fresh data."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Fiber contact-reveal modes and deliverability"
    url: "https://docs.fiber.ai/enrichment/contact-reveal"
    claim: "Contact verification varies by stack and settings: Instant does not reverify addresses, MINIMUM patience skips deliverability checks, and returned status or validationStatus can be valid, risky, unknown or invalid."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
classificationRationaleMd: "Fiber equips agents to discover and enrich company and person records through natural-language search and a remote MCP surface. Core provides intent-ranked operation discovery, per-operation schemas and operation calls, reducing the filter-schema and tool-list context an agent needs. The hosted data service equips the customer's agent rather than running it."
bestForMd: "Sales, recruiting, enrichment, and market-mapping workflows that need company, people, job, or verified contact data from partial identifiers or search criteria."
limitationsMd: "Published credit costs are representative and organization-specific pricing can differ; integrations should use each response's chargeInfo and handle HTTP 402 when credits are exhausted. Indexed search is distinct from live fetch; live fetch can return cached data with advice when fresh retrieval is unavailable. Contact verification depends on the stack and settings: Instant does not reverify at request time, and returned email statuses can be risky, unknown or invalid. Natural-language search can drop unsupported filters or relax constraints; inspect parsedParams, unsupportedFilters and first-page autoLoosenings before trusting matches."
verificationLevel: "documentation-reviewed"
logoUrl: "https://www.fiber.ai/images/new/favicons/android-icon-192x192.png"
ogImageUrl: "https://www.fiber.ai/images/opengraph.png"
sortOrder: 20
---

Fiber provides hosted search and enrichment APIs for companies, people, jobs and contact data. It combines indexed search with separate live-fetch operations, natural-language company and people search, and contact-reveal stacks. Documented filters include funding, employer history, job postings and technologies.

## Features

- Hosted API search endpoints for companies, people, jobs, and combined searches
- Natural-language company and people search, plus structured company, people, job-posting and combined company/people search
- Reverse email lookup plus contact enrichment, live fetch, and CRM-style enrichment endpoints
- Verified email and phone waterfalls with bounce detection and validation
- Live LinkedIn profile and company fetch, with cached fallback when fresh retrieval is unavailable

## So agents can...

- Build lead or candidate lists from partial information instead of exact identifiers
- Enrich signups, CRM records, or outbound targets with verified company and contact data
- Pull fresh people, job, and company signals into recruiting, sales, or market-mapping workflows
