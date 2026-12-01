---
slug: "gptenv-x402-service-catalog"
name: "gptenv x402 Service Catalog"
description: "Find task-specific verification services over MCP, inspect free examples and pay for custom checks over x402."
category: "specialized-search-discovery-engines"
tags: ["mcp", "x402", "verification", "agent-commerce"]
websiteUrl: "https://gptenv-x402-catalog.defcronyke.workers.dev/"
githubUrl: "https://github.com/gptenv/x402-services"
classification: "agent-native"
entityType: "web-api"
developerName: "gptenv"
pricing: "freemium"
docsUrl: "https://github.com/gptenv/x402-services#find-services-over-mcp"
interfaces: ["MCP", "REST API"]
deploymentModes: ["hosted"]
classificationRationaleMd: "An agent can select a verification API by task, inspect its schema and example data, and follow published payment requirements for a custom call."
limitationsMd: "The catalog MCP endpoint provides discovery. Custom checks use separate paid HTTP routes and require an x402-capable client with USDC on Base."
evidenceSources:
  - title: "Catalog setup and buyer workflow"
    url: "https://github.com/gptenv/x402-services#find-services-over-mcp"
    claim: "Documents free MCP search and detail tools, with request schemas, worked examples and purchase links."
    accessedAt: "2026-12-01"
    sourceType: "official-repository"
  - title: "Public x402 discovery manifest"
    url: "https://gptenv-x402-catalog.defcronyke.workers.dev/.well-known/x402.json"
    claim: "Lists paid endpoints and their x402 payment requirements, including the Base network and base-unit amounts."
    accessedAt: "2026-12-01"
    sourceType: "official-documentation"
---
The gptenv catalog exposes task-specific checks for software delivery, data operations, and publishing. Agents can start with a free worked example and use a separate paid HTTP route to check their own input.

## So agents can...

- Find a service by describing the check they need to run.
- Inspect its input schema, synthetic example, and purchase links before making a paid request.
- Use a deterministic verification result as evidence in a downstream workflow.
