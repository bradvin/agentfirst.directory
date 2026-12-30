---
slug: "health-vietnam"
name: "Health Vietnam"
description: "Zero-auth multilingual medical knowledge, clinical calculators, and Vietnam facility search over MCP"
seoTitle: "Health Vietnam MCP for Multilingual Clinical Reference and Calculators"
seoDescription: "Connect AI assistants to Health Vietnam's zero-auth Streamable HTTP MCP server for 8-language medical search, 60 clinical calculators, 52 health quizzes, and 134,700+ Vietnam facilities."
agentSummary: "Health Vietnam exposes a public, zero-authentication Streamable HTTP MCP server and companion agent portal covering evidence-based medical guides across 8 languages, 60 validated clinical calculators (AHA PREVENT 2024, CKD-EPI 2021, FIB-4, WHO Asia-Pacific BMI), 52 health quiz methodologies, 134,700+ Vietnam medical facilities, and healthcare jobs. All tools are read-only and educational; agents are instructed to cite canonical HTML URLs and avoid treating calculator outputs as medical diagnosis."
category: "specialized-search-discovery-engines"
tags:
  - "mcp"
  - "healthcare"
  - "clinical-calculators"
  - "multilingual"
  - "vietnam"
websiteUrl: "https://healthvietnam.com/en/ai-agent"
githubUrl: "https://github.com/healthvietnam/healthvietnam.com"
pricing: "free"
classification: "agent-enabling"
entityType: "web-api"
developerName: "Health Vietnam"
docsUrl: "https://healthvietnam.com/agents.md"
pricingUrl: "https://healthvietnam.com/en/ai-agent"
interfaces:
  - "MCP"
  - "REST API"
  - "A2A"
deploymentModes:
  - "hosted"
evidenceSources:
  - title: "Health Vietnam MCP discovery manifest"
    url: "https://healthvietnam.com/.well-known/mcp.json"
    claim: "Documents the public read-only Streamable HTTP MCP server at https://healthvietnam.com/mcp with authentication type none, 12 named tools, and companion resources (llms.txt, llms-full.txt, agents.md, openapi.json)."
    accessedAt: "2026-12-23"
    sourceType: "official-documentation"
  - title: "Health Vietnam public reference repository"
    url: "https://github.com/healthvietnam/healthvietnam.com"
    claim: "Documents 60 free browser-private clinical calculators (60/60 callable via remote MCP), 52 interactive health quizzes, 5 installable Agent Skills (SKILL.md), and 8 live language editions under CC BY 4.0."
    accessedAt: "2026-12-23"
    sourceType: "official-repository"
classificationRationaleMd: "Health Vietnam is an agent-enabling domain knowledge and clinical-calculation service exposing a zero-auth hosted MCP server, OpenAPI specification, and A2A agent card for structured retrieval; it is not an autonomous agent runtime."
inclusionRationaleMd: "The service documents 12 read-only MCP tools over a specialized multilingual health corpus, 60 clinical calculators, and a 134,700+ facility registry, returning structured data with canonical HTML provenance beyond generic web search."
bestForMd: "AI assistants and health research workflows needing structured evidence-based medical references, WHO Asia-Pacific clinical calculations, or Vietnam medical facility and BHYT directory lookups without API keys."
notBestForMd: "Clinical diagnosis, emergency triage, storing protected health information (PHI), or workflows requiring an autonomous agent runtime."
limitationsMd: "All endpoints are read-only and strictly educational/non-diagnostic. Clinical calculations require human clinician verification before medical decisions, and facility/job coverage is focused on Vietnam and Southeast Asia."
unknownsMd: "The reviewed first-party sources do not publish third-party uptime SLAs or independent clinical validation audits beyond the cited international guidelines."
verificationLevel: "documentation-reviewed"
---

Health Vietnam provides a public, zero-authentication remote MCP server and open multilingual health reference directory across 8 languages (`vi`, `en`, `zh`, `th`, `id`, `km`, `lo`, `my`). It pairs structured clinical retrieval with 60 deterministic clinical calculators, 52 health quiz methodologies, and a searchable registry of 134,700+ Vietnam medical facilities.

## Agent workflows

- Connect directly to `https://healthvietnam.com/mcp` over Streamable HTTP with no API key or OAuth setup.
- Search evidence-based medical guides, knowledge graphs, and topic hubs across 8 languages and cite the returned canonical HTML URLs.
- Invoke `calculate_health_metric` and `get_clinical_methodology` for 60 clinical calculators (including AHA PREVENT 2024, CKD-EPI 2021 eGFR, FIB-4, Sampson-NIH 2020 lipids, and WHO Asia-Pacific BMI).
- Query `search_medical_directory` and `search_healthcare_jobs` for Vietnam healthcare facilities and roles.

## Pricing

- Free: public read-only access with no account or API key required (`CC-BY-4.0` reference repository).

## Setup and safeguards

Discovery manifests are published at `/.well-known/mcp.json`, `/.well-known/agent-card.json`, `/agents.md`, `/llms.txt`, and `/openapi.json`. The server is read-only and Zero-PHI; agents should avoid sending personally identifiable patient records and should present calculator outputs as educational reference rather than medical advice.
