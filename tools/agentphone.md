---
slug: "agentphone"
name: "AgentPhone"
description: "API-driven phone calls for autonomous agents"
category: "agent-identity-communication"
tags:
  - "phone"
  - "voice"
  - "communication"
websiteUrl: "https://agentphone.ai/"
pricing: "paid"
classification: "agent-native"
entityType: "web-api"
developerName: "AgentPhone"
docsUrl: "https://docs.agentphone.ai/"
pricingUrl: "https://docs.agentphone.ai/usage"
interfaces:
  - "REST API"
  - "TypeScript SDK"
  - "Python SDK"
  - "MCP server"
  - "webhooks"
  - "server-sent events"
deploymentModes:
  - "hosted voice mode"
  - "customer webhook mode"
evidenceSources:
  - title: "AgentPhone documentation — agent numbers, messaging, and voice"
    url: "https://agentphone.ai/docs"
    claim: "The official docs describe agents that own phone numbers and support SMS, MMS, iMessage, inbound and outbound calls, hosted or webhook voice operation, signed webhooks, and live transcripts."
    accessedAt: "2026-09-03"
    sourceType: "official-documentation"
  - title: "AgentPhone API reference — REST and SDK interfaces"
    url: "https://docs.agentphone.ai/api-reference"
    claim: "AgentPhone provides a bearer-authenticated REST API plus TypeScript/JavaScript and Python SDKs for numbers, agents, messages, calls, and usage."
    accessedAt: "2026-09-03"
    sourceType: "official-documentation"
  - title: "AgentPhone MCP documentation — natural-language phone tools"
    url: "https://docs.agentphone.ai/mcp"
    claim: "The documented MCP 0.8.0 source exposes tools to buy and list numbers, read and send messages, place calls, and inspect usage. Number release is not exposed in this version; the docs direct users to REST or the dashboard, and connected-server tool availability can differ."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "AgentPhone usage and billing — rates, credit, and provisioning limits"
    url: "https://docs.agentphone.ai/usage"
    claim: "AgentPhone uses pay-as-you-go billing with $5 in initial credit and published number, voice, SMS, and optional paid recording rates. Self-serve number limits are account-specific and available through GET /v1/usage; ten is an example value, not a universal cap."
    accessedAt: "2026-12-28"
    sourceType: "official-pricing"
  - title: "AgentPhone phone numbers — standard provisioning and enabled-account UK access"
    url: "https://docs.agentphone.ai/documentation/guides/phone-numbers"
    claim: "Standard SMS/voice numbers are available in the US and Canada; UK numbers are available only on enabled accounts. Number release is documented through the REST API."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "AgentPhone calls — retrieval, transcripts, recording, and voice modes"
    url: "https://docs.agentphone.ai/documentation/guides/calls"
    claim: "Call retrieval includes status and inline transcripts, with a separate SSE transcript stream for live and completed calls. recordingUrl is conditional on the recording add-on being active. Outbound phone calls require a configured agent, an eligible attached number, and calling access; hosted voice needs no customer voice backend, while custom webhook voice does."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "AgentPhone webhooks — call-ended transcript and optional analysis"
    url: "https://docs.agentphone.ai/documentation/guides/webhooks"
    claim: "The agent.call_ended webhook delivers the full transcript, duration, and optional analysis; its example includes summary and callSuccessful fields. This is separate from call retrieval and does not establish unconditional summary or outcome fields in polling responses."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
verificationLevel: "documentation-reviewed"
classificationRationaleMd: "AgentPhone gives AI agents their own phone-number identities and direct programmatic tools for messaging and calls, making agent operation the core product surface rather than a generic telephony integration alone."
bestForMd: "Agents that need their own US or Canadian number, or a UK number on an enabled account, for voice and SMS-based workflows through an API, SDK, or MCP, with webhooks for event-driven follow-up. Hosted voice suits builders without a customer voice backend; custom voice logic uses a synchronous webhook."
limitationsMd: "Standard numbers are available in the US and Canada; UK provisioning requires an enabled account. Self-serve number limits are account-specific; check GET /v1/usage. Outbound phone calls need a configured agent, an eligible attached number, and calling access; initial credit alone may not unlock calling. MCP 0.8.0 does not expose number release; use REST or the dashboard. Call-ended analysis is optional, and recordingUrl is populated only while the paid recording add-on is active. Usage is pay-as-you-go after the initial credit, and downstream carriers can accept a message without guaranteeing final delivery."
unknownsMd: "No independent call-completion, transcription-accuracy, carrier-delivery, or voice-quality benchmark was found in the reviewed first-party documentation."
logoUrl: "https://agentphone.ai/favicon.png?v=3"
ogImageUrl: "https://agentphone.ai/og-image.png"
sortOrder: 20
---

AgentPhone gives agents phone numbers for inbound and outbound calls and messaging. Outbound phone calls can be initiated through the API after configuring an agent, attaching an eligible number, and obtaining calling access. Standard number provisioning covers the US and Canada, with UK numbers only on enabled accounts; account-specific number limits are available through `GET /v1/usage`.

Call retrieval exposes status, duration, and inline transcripts, with a separate server-sent events (SSE) transcript stream for live and completed calls. The `agent.call_ended` webhook separately delivers the full transcript and optional analysis, with example fields such as `summary` and `callSuccessful`; these are not guaranteed summary or outcome fields in polling responses. Recordings are an optional paid add-on, and `recordingUrl` is populated only while that add-on is active.

Hosted voice uses the built-in LLM without a customer voice backend. Custom webhook voice instead requires a synchronous voice webhook that supplies responses. The documented MCP 0.8.0 interface supports buying and listing numbers, messaging, calls, and usage, but not number release; use REST or the dashboard for release and check the connected server's available tools.

## Features

- API-initiated outbound phone calls using a configured agent and eligible attached number, subject to calling access
- AI-managed phone conversations that can navigate menus and speak with humans
- Call status and inline transcript retrieval, plus live or replayed transcript turns through SSE
- Call-ended webhook transcripts with optional analysis for downstream automation
- Optional paid recordings with conditional `recordingUrl` availability
- Hosted voice without a customer voice backend, or custom logic through a synchronous voice webhook

## So agents can...

- Call businesses to book reservations, confirm appointments, or cancel services
- Escalate from chat to real-world phone execution when a task cannot be finished through APIs
- Hand call status and transcripts, and optional webhook analysis when available, back to planner agents for the next workflow step
