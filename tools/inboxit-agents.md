---
slug: "inboxit-agents"
name: "InboxIt Agents"
description: "Dedicated application inboxes with scoped email access for AI agents"
category: "agent-identity-communication"
tags:
  - "email"
  - "communication"
websiteUrl: "https://inboxit.wtf/agents/"
githubUrl: "https://github.com/OneDigit-Group/inboxit-agents"
pricing: "unknown"
classification: "agent-enabling"
entityType: "web-api"
developerName: "InboxIt"
interfaces:
  - "API"
  - "CLI"
evidenceSources:
  - title: "InboxIt Agents product page"
    url: "https://inboxit.wtf/agents/"
    claim: "Builders can assign an application inbox to an agent and grant read, reply, or send permissions for its workflow."
    accessedAt: "2026-12-02"
    sourceType: "official-product-page"
  - title: "InboxIt Agents Python and CLI quickstart"
    url: "https://github.com/OneDigit-Group/inboxit-agents"
    claim: "The maintained example retrieves an incoming message using a workspace ID, an inbox UUID, and an API key with messages:read scope. The README also gives a CLI command for the same inbox."
    accessedAt: "2026-12-02"
    sourceType: "official-repository"
classificationRationaleMd: "An agent builder can give a workflow a dedicated email address and choose which operations its credentials permit. The agent can use incoming mail as input."
limitationsMd: "The quickstart requires an InboxIt workspace and a provisioned inbox. Its example covers receiving and reading a test message."
---

A builder creates or selects an application inbox and assigns it to an agent. For example, a support triage agent can read incoming requests using a credential scoped to reading messages. Builders can grant reply access to workflows that answer those requests.

## So agents can...

- Retrieve incoming email from their assigned inbox through the API.
- Process an email request using read-only access when the workflow only needs its contents.
