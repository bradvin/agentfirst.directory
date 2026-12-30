---
slug: "agent-barn"
name: "Agent Barn"
description: "Open-source control plane that runs AI agents on your own Kubernetes cluster and records every conversation, tool call, log and cost"
category: "orchestrators"
tags:
  - "control-plane"
  - "kubernetes"
  - "self-hosted"
  - "observability"
websiteUrl: "https://agentbarn.dev"
githubUrl: "https://github.com/aai-labs/agent-barn"
pricing: "open-source"
classification: "agent-native"
entityType: "software-application"
developerName: "AAI Labs"
docsUrl: "https://agentbarn.dev/guides"
interfaces:
  - "Slack"
  - "Microsoft Teams"
  - "Telegram"
  - "Discord"
deploymentModes:
  - "self-hosted"
classificationRationaleMd: "The agent is the core unit: each defined agent runs in its own pod with its own model key, access roles, and recorded history, on a control plane that manages the agents' lifecycle."
bestForMd: "Platform and DevOps teams that want to run AI agents inside their own Kubernetes cluster, reach them from team chat tools, and see per-agent activity and spend."
limitationsMd: "Self-hosted only; the README describes a Kubernetes and Helm deployment and no hosted option. Model calls route through an OpenRouter key supplied by the operator. This listing is based on the project's README and license, not hands-on testing."
evidenceSources:
  - title: "Agent Barn README"
    url: "https://github.com/aai-labs/agent-barn"
    claim: "The README describes Agent Barn as an open-source control plane for AI agents that run in the operator's own Kubernetes cluster, with agents reachable from Slack, Microsoft Teams, Telegram, and Discord."
    accessedAt: "2026-12-01"
    sourceType: "official-repository"
  - title: "Agent Barn README, feature list"
    url: "https://github.com/aai-labs/agent-barn#readme"
    claim: "The README lists a separate model key per agent on a LiteLLM proxy, per-agent token and spend attribution, organisation roles and per-agent access roles, and an audit trail of conversation history, a tool-call log, and domain events."
    accessedAt: "2026-12-01"
    sourceType: "official-repository"
  - title: "Agent Barn license"
    url: "https://github.com/aai-labs/agent-barn/blob/main/LICENSE"
    claim: "The repository is licensed under Apache-2.0."
    accessedAt: "2026-12-01"
    sourceType: "official-license"
---

Agent Barn is an open-source (Apache-2.0) control plane for AI agents. Your team talks to agents in Slack, Teams, Telegram, Discord or email, agents work across Jira, GitHub, Confluence and more, and every conversation, tool call, log and cost is recorded. It runs agent runtimes like Hermes and OpenClaw on your own Kubernetes cluster, deployed with Helm.

## So agents can...

- Run in your own cluster, one pod per running agent, each with its own model key.
- Be reached from the chat tools your team already uses.
- Have their conversations, tool calls and spend recorded per agent.
