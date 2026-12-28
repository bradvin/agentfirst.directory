---
slug: "supermemory"
name: "Supermemory"
description: "Context and persistent memory infrastructure for AI agents"
category: "long-term-memory-state-management"
tags:
  - "agent-memory"
  - "long-term-memory"
  - "context-engineering"
  - "rag"
websiteUrl: "https://supermemory.ai/"
githubUrl: "https://github.com/supermemoryai/supermemory"
pricing: "freemium"
classification: "agent-enabling"
entityType: "web-api"
developerName: "Supermemory"
docsUrl: "https://supermemory.ai/docs/quickstart"
pricingUrl: "https://supermemory.ai/pricing/"
licenseUrl: "https://github.com/supermemoryai/supermemory/blob/main/LICENSE"
interfaces:
  - "REST API"
  - "TypeScript SDK"
  - "Python SDK"
  - "MCP server"
  - "agent plugins"
  - "local command-line runtime"
deploymentModes:
  - "hosted"
  - "local"
  - "self-hosted"
  - "air-gapped enterprise"
evidenceSources:
  - title: "Supermemory quickstart — memory API and SDK access"
    url: "https://supermemory.ai/docs/quickstart"
    claim: "The current quickstart demonstrates authenticated ingestion, search, and profiles with TypeScript and Python examples using the namespace-based v5 API."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Supermemory repository — memory, profiles, search, and local operation"
    url: "https://github.com/supermemoryai/supermemory"
    claim: "The maintained repository describes a memory and context engine with fact extraction, user profiles, hybrid search, connectors, multimodal processing, agent plugins, MCP access, and a local runtime that can use Ollama offline."
    accessedAt: "2026-09-03"
    sourceType: "official-repository"
  - title: "Supermemory pricing — hosted usage and deployment options"
    url: "https://supermemory.ai/pricing/"
    claim: "The pricing page lists free and paid credit-based API plans, a free local binary limited to 10,000 stored documents, own-cloud or dedicated deployments on Scale and Enterprise, and Enterprise air-gapped options. It scopes MIT to the main repository, including MCP, and plugins, Apache 2.0 to the TypeScript and Python SDKs, and states that the memory engine is not open source."
    accessedAt: "2026-12-28"
    sourceType: "official-pricing"
  - title: "Supermemory repository license — MIT for covered repository code"
    url: "https://github.com/supermemoryai/supermemory/blob/main/LICENSE"
    claim: "The public repository's LICENSE is MIT; this does not license the proprietary memory engine or the local server binary built from a separate non-public codebase."
    accessedAt: "2026-12-28"
    sourceType: "official-license"
  - title: "Supermemory local — binary scope, limits, and offline conditions"
    url: "https://supermemory.ai/docs/self-hosting/overview"
    claim: "The non-open-source local binary is free within a 10,000-stored-document lite limit and uses a bring-your-own extraction model. Offline text processing needs local models after the embedding model download, with telemetry and update checks disabled for no such outbound calls; webpage ingestion uses Firecrawl and PDF/image processing uses cloud model APIs. The comparison excludes local connectors and Supermemory MCP, and v5 SDKs require server v0.0.9 or later."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Supermemory local versus Enterprise — deployment responsibilities"
    url: "https://supermemory.ai/docs/self-hosting/local-vs-enterprise"
    claim: "Local targets individual developers on one machine with their own extraction model; Enterprise adds proprietary models, organizational controls, connectors, and fully managed or dedicated deployment options. Changing the connection does not transfer local data."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Supermemory SDK guide — separate Python and TypeScript documentation"
    url: "https://supermemory.ai/docs/integrations/supermemory-sdk"
    claim: "The official SDK guide separately documents Python installation, client configuration, ingestion, and search alongside TypeScript, including local base URL configuration for server v0.0.9 or later."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
verificationLevel: "documentation-reviewed"
classificationRationaleMd: "Supermemory supplies memory ingestion, profile building, retrieval, search, and connectors to other agents and applications rather than deciding their goals or actions, so it is agent-enabling."
bestForMd: "Agent builders needing durable user memory, document retrieval, profiles, or context search through a hosted API; individual developers can prototype with the local binary within its document limit using their own model. Use the platform for connectors or Supermemory MCP, and confirm commercial deployment terms for organizational or air-gapped needs."
limitationsMd: "Hosted usage requires an available credit balance, and connector access varies by plan. The local server is a non-open-source binary, free within its lite limit of 10,000 stored documents, with a bring-your-own extraction model; its documented comparison excludes connectors and Supermemory MCP. Offline text processing requires local embeddings and a local LLM after the first embedding-model download; disable telemetry and update checks for no such outbound calls. Webpage ingestion uses Firecrawl, and PDFs/images require cloud model APIs, so offline text support is not universal offline ingestion. v5 SDKs require local server v0.0.9 or later. Changing baseUrl does not migrate local data. Scale/Enterprise offer commercial deployment options, and Enterprise uses proprietary models with managed or dedicated hosting; confirm model, network, and operational responsibilities for the particular deployment rather than assuming all Enterprise or air-gapped deployments are operator-managed or fully offline."
unknownsMd: "Performance and benchmark leadership claims in first-party pages were not independently reproduced. Runtime behavior, SDK/server compatibility, and feature parity among the hosted API, local binary, and commercial deployments were not tested. Deployment-specific Enterprise contractual responsibilities, network isolation, and certification were not independently verified."
---

Supermemory provides memory and context infrastructure for agents through a hosted API, a non-open-source local binary, and commercial deployment options. It combines extracted memories, evolving user profiles, and document retrieval; connectors and Supermemory MCP are platform features, not included in the documented local binary comparison.

The public repository, including the MCP server, and plugins are MIT-licensed; the TypeScript and Python SDKs are separately Apache 2.0-licensed. These licences do not make the proprietary memory engine or its local server binary open source. Local use has a 10,000-stored-document lite limit and requires your own extraction model; Enterprise offers proprietary models and managed or dedicated options whose responsibilities depend on the deployment.

## So agents can...

- Retain facts and user context across sessions
- Retrieve documents and memories through one context layer
- Update profiles as information changes over time
