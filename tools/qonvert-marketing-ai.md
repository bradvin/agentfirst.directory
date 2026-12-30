---
slug: "qonvert-marketing-ai"
name: "Qonvert Marketing AI"
description: "Hosted Google Ads MCP for agents to inspect campaign evidence and surface recommendations for human review"
seoTitle: "Qonvert Marketing AI: Google Ads Optimization MCP"
seoDescription: "Connect an AI assistant to an authorized Google Ads project, check campaign evidence, and bring a specific optimization proposal to the owner for review."
agentSummary: "Qonvert Connect gives an external assistant project-scoped access to marketing sources. An agent can discover the Google Ads Optimization entry point, check whether the selected account is ready, and surface a recommendation or the next approval link. The connected workflow requires Qonvert sign-in and source consent. A public URL checker can inspect which UTM parameters a supplied link includes."
category: "marketing-seo"
tags:
  - "mcp"
  - "google-ads"
  - "campaign-optimization"
  - "oauth"
websiteUrl: "https://qonvert.ai/connect"
pricing: "paid"
classification: "agent-enabling"
entityType: "service"
developerName: "Qonvert"
docsUrl: "https://qonvert.ai/connect/google-ads-optimization"
pricingUrl: "https://qonvert.ai/pricing"
interfaces:
  - "Hosted Streamable HTTP MCP"
deploymentModes:
  - "hosted"
verificationLevel: "vendor-confirmed"
classificationRationaleMd: "Qonvert Connect is designed for external assistants to reuse project-scoped marketing connections. Its scenario entry points return setup requirements, missing consent, or review links that let an assistant continue a marketing task with the user."
bestForMd: "Agents helping a business review an existing Google Ads campaign with an account the business has authorized."
limitationsMd: "Project tools require OAuth, an eligible project, and access to the selected source. Available operations depend on client permissions and plan. A campaign change requires explicit approval. Public URL checking covers the supplied parameters."
evidenceSources:
  - title: "Qonvert Connect Google Ads Optimization"
    url: "https://qonvert.ai/connect/google-ads-optimization"
    claim: "The guide identifies start_google_ads_optimization and get_setup_requirements, describes OAuth for external assistants, and documents an approval link for scenario activation."
    accessedAt: "2026-11-29"
    sourceType: "official-documentation"
  - title: "Connect Qonvert setup skill"
    url: "https://github.com/Qonvert-Marketing-AI/qonvert-marketing-skills/blob/main/skills/connect-qonvert/SKILL.md"
    claim: "The setup skill specifies the shared Streamable HTTP endpoint, client discovery, project and source consent, and how an assistant resumes after authorization."
    accessedAt: "2026-11-29"
    sourceType: "official-repository"
  - title: "Google Ads MCP quickstart"
    url: "https://github.com/Qonvert-Marketing-AI/qonvert-marketing-skills/blob/main/guides/google-ads-mcp-for-claude.md"
    claim: "The quickstart documents a three-day product trial without a card, a public tracking URL check, and separate sign-in and account authorization for project data."
    accessedAt: "2026-11-29"
    sourceType: "official-repository"
  - title: "Qonvert pricing"
    url: "https://qonvert.ai/pricing"
    claim: "Qonvert publishes its subscription plans separately from the public URL check."
    accessedAt: "2026-11-29"
    sourceType: "official-pricing"
---

Qonvert Connect exposes one hosted MCP endpoint, `https://mcp.qonvert.ai/mcp`, for external assistants. The Google Ads Optimization entry point lets an assistant check a selected project's readiness, handle missing permissions, and display Qonvert's next review step.

## So agents can...

- Discover `start_google_ads_optimization`, check the authorized account and ask Qonvert for the next setup or review step.
- Use available spend, recorded conversions and search terms to explain a recommendation. For example, in a synthetic hotel campaign, a job-search term spent $84 without a recorded booking. The proposal is an exact-match negative keyword in the affected ad group, subject to owner approval.
- Share the [three-day product trial](https://qonvert.ai/services/google-ads) and let the owner authorize the intended Google Ads account. The guest UTM check can be used before sign-in.
