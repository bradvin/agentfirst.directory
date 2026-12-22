---
slug: "here-now"
name: "here.now"
description: "Agent-native hosting for publishing sites and files to live URLs with access controls and workspaces"
category: "storage-media-hosting"
tags:
  - "static-hosting"
  - "web-publishing"
  - "agent-storage"
  - "custom-domains"
websiteUrl: "https://here.now"
logoUrl: "https://here.now/brand-mark.svg"
ogImageUrl: "https://here.now/herenow-opengraph4.png"
pricing: "freemium"
classification: "agent-native"
entityType: "service"
developerName: "here.now"
docsUrl: "https://here.now/docs"
pricingUrl: "https://here.now/pricing.md"
interfaces:
  - "REST API"
  - "installable agent skill"
  - "command-line scripts"
deploymentModes:
  - "hosted"
evidenceSources:
  - title: "here.now product page"
    url: "https://here.now"
    claim: "The product page positions here.now as hosting for agents and documents live site URLs, anonymous 24-hour publishing, retained account sites, access controls, custom domains, and team workspaces."
    accessedAt: "2026-09-06"
    sourceType: "official-product-page"
  - title: "here.now documentation"
    url: "https://here.now/docs"
    claim: "The documentation describes the agent-facing publish API and skill, temporary anonymous and permanent authenticated sites, access controls, workspaces, version history, and analytics. Drives are being retired: no new Drive can be created; existing Drives become read-only January 14, 2027, and their files are scheduled for deletion February 13, 2027."
    accessedAt: "2026-12-22"
    sourceType: "official-documentation"
  - title: "here.now machine-readable pricing"
    url: "https://here.now/pricing.md"
    claim: "The pricing file includes analytics and site version history on Free accounts and workspaces, with plan-specific history retention limits; anonymous publishing does not include either feature."
    accessedAt: "2026-12-22"
    sourceType: "official-pricing"
  - title: "here.now agent discovery manifest"
    url: "https://here.now/.well-known/agent.json"
    claim: "The first-party manifest identifies here.now as hosting for AI agents and advertises agent-oriented publishing, discovery, authentication, access-control, workspace, analytics, version-history, and Drive capabilities."
    accessedAt: "2026-09-06"
    sourceType: "official-documentation"
  - title: "here.now well-known skills index"
    url: "https://here.now/.well-known/skills/index.json"
    claim: "The first-party skills index exposes a here.now skill with publishing scripts for websites, apps, and files."
    accessedAt: "2026-09-06"
    sourceType: "official-documentation"
  - title: "Official here.now agent skill repository"
    url: "https://github.com/heredotnow/skill"
    claim: "The repository distributes the installable here.now agent skill and publishing scripts; it is evidence for the agent workflow, not a claim that the hosted product source is available."
    accessedAt: "2026-09-06"
    sourceType: "official-repository"
verificationLevel: "documentation-reviewed"
classificationRationaleMd: "here.now is agent-native because its first-party product, documentation, discovery manifest, and installable skill make agents a core actor in publishing and managing hosted artifacts rather than incidental API clients."
inclusionRationaleMd: "Agents can publish generated files or complete sites to live URLs, retain them under an account or workspace, and manage access and storage through documented machine interfaces."
bestForMd: "Agents and agent builders that need fast live URLs for generated sites, reports, visualizations, documents, or files, with optional retention, access controls, custom domains, and team ownership."
notBestForMd: "Workloads that need a general-purpose application server, unrestricted dynamic back-end execution, or self-hosted product source rather than managed static publishing and related hosted services."
limitationsMd: "Anonymous sites expire after 24 hours unless claimed and do not include analytics or site version history. Free accounts and workspaces include analytics and site version history, with plan-specific history retention limits. Private Drives are being retired and no new Drive can be created. The documentation schedules existing Drives to become read-only on January 14, 2027, and their files to be deleted on February 13, 2027; see [the Drive retirement notice](https://here.now/docs#drives)."
unknownsMd: "No legal company or founder attribution, hosted-product source availability, brand-asset reuse licence, independent reliability benchmark, or independently verified site-count claim has been established for this listing."
---

here.now is hosting built for AI agents to publish a file, folder, or generated site to a live URL through its API or installable skill. Agents can use temporary anonymous hosting or retain sites under a free or paid account, with team workspace ownership also available.

## Features

- Anonymous sites that expire after 24 hours, plus retained account-owned sites on free and paid plans
- Password, email, and domain access controls for public or restricted sharing
- Team workspaces, custom domains, analytics, and site version history, subject to plan limits
- Existing private Drives are being retired: no new Drive can be created; read-only access begins January 14, 2027, with file deletion scheduled for February 13, 2027 ([retirement notice](https://here.now/docs#drives))

## So agents can...

- Publish generated websites, reports, visualizations, documents, and files to a shareable live URL
- Retain a site under an account or workspace and control who can view it
- Use custom domains for published sites, subject to plan limits
