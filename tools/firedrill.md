---
slug: "firedrill"
name: "Firedrill"
description: "Simulation platform for AI agents. Run your agent in a simulated world of apps, data and people, and see what it did, what went wrong and why."
seoTitle: "Firedrill: Simulation Platform for AI Agents"
seoDescription: "Run any AI agent in a simulated world of apps, data and people. A coding agent sets it up through MCP or the CLI, and the report shows what the agent did and why."
agentSummary: "Firedrill lets a coding agent set up and run simulations of the AI agent a developer is building. The developer's agent runs on their own machine; its tool calls go to simulated apps such as Slack, Stripe, Gmail and GitHub that keep state between calls, with simulated users and scenarios around it. The report shows each call, each changed record and whether each check passed."
category: "agent-testing-qa"
tags:
  - "agent-simulation"
  - "agent-testing"
  - "simulation-environment"
  - "mcp"
  - "cli"
websiteUrl: "https://firedrill.run"
pricing: "unknown"
classification: "agent-enabling"
entityType: "service"
developerName: "Firedrill"
docsUrl: "https://docs.firedrill.run"
interfaces:
  - "MCP"
  - "CLI"
deploymentModes:
  - "hosted"
classificationRationaleMd: "A coding agent uses Firedrill's remote MCP server or CLI to build a simulated world, run the developer's existing AI agent in it and read the report. It is simulation infrastructure for AI agents, not a generic API wrapper or a coding-agent orchestrator."
bestForMd: "Developers, and the coding agents working for them, who want to see how an AI agent behaves across realistic tasks and hard cases before launch, or after a prompt, model or tool change."
notBestForMd: "Teams that need their agent tested against live production systems, or desktop, computer-use and voice agents, which the current release does not support."
limitationsMd: "The developer's agent runs on their own machine, started from a local plan. Simulated apps cover the operations each one declares, not every corner of the real API. The remote MCP server plans worlds and reads reports; it does not start the developer's code."
unknownsMd: "This submission does not establish independent benchmarks of how closely each simulated app matches its real service."
evidenceSources:
  - title: "How Firedrill works"
    url: "https://docs.firedrill.run/concepts/how-it-works"
    claim: "Explains that the agent runs on the developer's machine while Firedrill runs the simulated users, tools and scenarios, and defines worlds, scenarios, runners and reports."
    accessedAt: "2026-12-04"
    sourceType: "official-documentation"
  - title: "Set up your coding agent"
    url: "https://docs.firedrill.run/agents/setup"
    claim: "Documents connecting Claude Code, Codex, Cursor or VS Code to Firedrill with the remote MCP server, the skill and the CLI."
    accessedAt: "2026-12-04"
    sourceType: "official-documentation"
  - title: "Simulated apps and tools"
    url: "https://docs.firedrill.run/tools/overview"
    claim: "Documents simulated versions of services such as Gmail, Slack, Stripe, HubSpot and GitHub, each with its own data and state."
    accessedAt: "2026-12-04"
    sourceType: "official-documentation"
  - title: "Read reports"
    url: "https://docs.firedrill.run/results/reports"
    claim: "Documents reports that show how each run ended, the check results and the evidence behind them."
    accessedAt: "2026-12-04"
    sourceType: "official-documentation"
  - title: "Firedrill agent quickstart"
    url: "https://firedrill.run/agents"
    claim: "Gives the remote MCP address https://mcp.firedrill.run and the CLI setup command for coding agents."
    accessedAt: "2026-12-04"
    sourceType: "official-product-page"
---

Firedrill is a simulation platform for AI agents. Run your agent in a simulated
world of apps, data and people, and see what it did, what went wrong and why. It
works with any AI agent, and a coding agent can operate it for the developer
through the remote MCP server or the CLI.

## So agents can...

- Build a simulated world for the agent under test: simulated apps, starting data, simulated users and scenarios.
- Run the developer's existing agent against it, on the developer's machine, without touching real accounts.
- Read a report of every call, every changed record and every check, and explain what went wrong.
- Rerun the same scenarios after a prompt, model or tool change and compare the results.

Start from [Set up your coding agent](https://docs.firedrill.run/agents/setup), or
[try a live world without signing up](https://firedrill.run/try). Connect a coding
agent to `https://mcp.firedrill.run` (Streamable HTTP, OAuth) or run
`npx firedrill-run init` in the agent's repository.
