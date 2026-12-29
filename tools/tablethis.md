---
slug: "tablethis"
name: "TableThis"
description: "Agent-built tables and wikis for individuals and teams, with live linked values and scoped access"
seoTitle: "TableThis: Agent-Built Tables and Wikis for You and Teams"
seoDescription: "Build personal or shared tables and wikis through AI assistants, with permission-aware live cell references, scoped changes, conflict checks, and audit history."
agentSummary: "TableThis gives individuals and teams a shared backend for agent-built tables and wikis. Connected assistants can create tables for artifacts or sites, turn selected notes into wiki pages, and link cells so permitted readers see current values. Keep work private or shared across assistants, with scoped immediate edits or reviewable proposals, conflict checks, and audit history."
category: "storage-media-hosting"
tags:
  - "mcp"
  - "shared-data"
  - "documents"
  - "permissions"
  - "human-agent-collaboration"
websiteUrl: "https://www.tablethis.ai/"
ogImageUrl: "https://app.tablethis.ai/images/og-home-8057485d7c9e46d6720d3455d9a6a37a.png?vsn=d"
ogImageWidth: 1200
ogImageHeight: 630
pricing: "free"
classification: "agent-enabling"
entityType: "web-api"
developerName: "Second Coffee, LLC"
docsUrl: "https://www.tablethis.ai/docs"
interfaces:
  - "Remote MCP connector over HTTP with OAuth"
  - "Web application"
deploymentModes:
  - "hosted"
evidenceSources:
  - title: "TableThis connector setup and usage"
    url: "https://www.tablethis.ai/docs"
    claim: "Documents the hosted MCP URL and OAuth setup for shared tables and Markdown wiki pages, workspace-scoped reads, table and document operations, audited writes with conflict checks, distinct immediate-write and proposal/review/apply permissions, and restrictions on scheduled clients."
    accessedAt: "2026-12-19"
    sourceType: "official-documentation"
  - title: "TableThis product overview"
    url: "https://www.tablethis.ai/"
    claim: "Describes agent-built tables and wikis for individuals and teams, tables for artifacts/sites, permission-aware live cell references, private or shared workspaces, keyword and optional semantic search, and owner-enabled source-cited Company Brain for eligible saved rows and notes; advertises a free start with 300 MB across workspaces and no card."
    accessedAt: "2026-12-19"
    sourceType: "official-product-page"
  - title: "TableThis hosted-service terms"
    url: "https://www.tablethis.ai/terms"
    claim: "Identifies Second Coffee, LLC as operator and says the service is currently offered without charge, subject to usage limits and possible future paid plans."
    accessedAt: "2026-12-19"
    sourceType: "official-legal"
  - title: "TableThis privacy policy"
    url: "https://www.tablethis.ai/privacy"
    claim: "Explains workspace content processing, third-party embedding and AI providers, connected-client responsibilities, and retention including 30-day Free-plan document history and backup deletion windows."
    accessedAt: "2026-12-19"
    sourceType: "official-legal"
verificationLevel: "documentation-reviewed"
reviewedBy: "foo-bender"
reviewedAt: "2026-10-17"
classificationRationaleMd: "TableThis materially enables agents to work on shared records and documents across clients while enforcing workspace membership, OAuth scopes, conflict checks, and attributable changes. The qualifying value is its governed shared-data workflow, not merely the presence of an MCP endpoint."
inclusionRationaleMd: "The product owns persistent shared tables and documents together with access control, audited mutations, and proposal/review/apply workflows. Storage & Media is the closest existing category because agents persist, retrieve, and update shared documents and records with material permission and provenance controls; this is not a claim of a dedicated agent-memory abstraction."
bestForMd: "Individuals keeping personal tables and notes private, and teams building artifacts/sites or maintaining shared operational wikis across assistants, with live linked values, scoped access, and attributable changes."
notBestForMd: "Teams seeking an autonomous agent orchestrator, a dedicated extracted-memory engine, or guaranteed support for regulated data and enterprise compliance requirements."
limitationsMd: "An OAuth connection and appropriate workspace membership are required. Each person connects their own account; sharing an artifact or site does not grant backend access. Live linked cell values resolve when a wiki page is read and require permission to read the source record; otherwise readers see Value unavailable. Reading controls, semantic search, and Company Brain depend on enablement; Company Brain requires a workspace owner and eligible saved rows/notes. Connecting an assistant does not copy chat history. Approval is not universal: clients granted immediate-write permissions can edit directly; proposal, review, and apply permissions are distinct. Scheduled or always-on clients are documented as suggest-only. The current free service is usage-limited; the homepage advertises 300 MB across workspaces and no card. Hosted search sends document, record, and query text to an embedding provider, and requested AI features may use third-party model providers; connected AI clients have their own privacy terms. Free-plan document revision history and trashed documents/conflicts have 30-day retention terms, and deleted information may persist in backups for up to 30 days. Terms prohibit HIPAA-regulated PHI without a separate agreement and payment-card data."
unknownsMd: "No authenticated end-to-end tool execution, security audit, performance benchmark, or regulated-data certification was established for this listing. Hosted-service documentation does not establish a public backend source license or self-hosted feature parity."
---

TableThis is a shared backend for agent-built tables and wikis, for individuals and teams. Connected assistants can create tables for artifacts and sites, turn selected notes into Markdown wiki pages, and link table cells into those pages so permitted readers see current values. Keep personal work in a workspace where you are the only member, or share a team workspace across assistants.

Keyword search finds accessible table rows and wiki passages; semantic search adds meaning-based matches when enabled. When a workspace owner enables Company Brain, it can create and maintain source-cited wiki pages from eligible saved rows and notes. The homepage describes an hourly schedule; editing a topic yourself stops the Brain replacing it.

The hosted MCP connector is available at https://app.tablethis.ai/mcp. Agents operate on named workspaces under the user's permissions; mutations are audited and use conflict checks rather than silently overwriting newer values. Immediate writes and reviewable proposals use distinct permissions. Free to start with 300 MB across workspaces and no card; usage limits and possible future paid plans still apply.

## So agents can...

- create tables for artifacts/sites and turn selected notes into personal or shared wiki pages
- link current table values into wiki pages without revealing records the reader cannot access
- search permitted rows and wiki passages by keyword, or by meaning when semantic search is enabled
- preserve private personal information or shared team knowledge across different assistants
- propose changes for review, or edit directly only when the relevant permission is granted
- inspect change history and propose or apply undo operations under the documented permission model
