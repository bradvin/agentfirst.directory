---
slug: "canter"
name: "Canter"
description: "Hosted Linux sandboxes that coding agents can operate with workspace-scoped access and change review."
category: "agent-compute-sandbox-environments"
tags:
  - "linux-sandboxes"
  - "coding-agents"
  - "mcp"
websiteUrl: "https://canter.dev"
logoUrl: "https://canter.dev/icon.svg?icon.1f5syhxiyhu57.svg"
ogImageUrl: "https://canter.dev/og.png"
docsUrl: "https://canter.dev/docs/sandboxes"
pricingUrl: "https://canter.dev/sandboxes/cost"
pricing: "freemium"
classification: "agent-enabling"
entityType: "service"
developerName: "Canter"
verificationLevel: "documentation-reviewed"
interfaces:
  - "CLI"
  - "Go SDK"
  - "MCP"
deploymentModes:
  - "hosted"
classificationRationaleMd: "Coding agents can propose infrastructure changes, run commands inside isolated Linux environments and retrieve the results through a workspace-scoped interface."
bestForMd: "A coding agent that needs an isolated Linux shell for builds, tests or file operations alongside an existing local workflow."
limitationsMd: "Workspaces must enable Sandboxes and authorize the agent. The free 1 vCPU and 1 GiB size shares 50 awake hours each month across the workspace and uses mandatory idle sleep. Paid compute, storage and other charges follow the linked pricing terms."
evidenceSources:
  - title: "Canter sandbox documentation"
    url: "https://canter.dev/docs/sandboxes"
    claim: "Canter documents Linux environments for agent commands, files and tests, with sleep, wake and saved environments."
    accessedAt: "2026-12-07"
    sourceType: "official-documentation"
  - title: "Canter authority and approval"
    url: "https://canter.dev/docs/general/authority"
    claim: "Workspace grants restrict what an agent may do, and infrastructure changes have an approval path."
    accessedAt: "2026-12-07"
    sourceType: "official-documentation"
  - title: "Canter sandbox costs"
    url: "https://canter.dev/sandboxes/cost"
    claim: "Published paid compute for 500 awake hours at 2 vCPU and 4 GiB is estimated at USD 6.94 to 8.33 before other charges."
    accessedAt: "2026-12-07"
    sourceType: "official-pricing"
  - title: "Canter sandbox size and free-allowance implementation"
    url: "https://github.com/canter0/canter/blob/78e4f3717b73d2fce98400d73c26f85f180d6d29/internal/controlplane/sandboxes.go#L51-L78"
    claim: "The served release defaults to a shared 50 awake hours per month and automatic idle sleep."
    accessedAt: "2026-12-07"
    sourceType: "official-repository"
  - title: "Canter free sandbox size"
    url: "https://github.com/canter0/canter/blob/78e4f3717b73d2fce98400d73c26f85f180d6d29/internal/controlplane/sandboxes.go#L156-L164"
    claim: "The released size table specifies one vCPU and 1 GiB RAM for free-1x1."
    accessedAt: "2026-12-07"
    sourceType: "official-repository"
  - title: "Canter machine-readable product overview"
    url: "https://canter.dev/llms.txt"
    claim: "Canter links its supported CLI, Go SDK and Streamable HTTP MCP endpoint and describes agent-operated infrastructure."
    accessedAt: "2026-12-07"
    sourceType: "official-documentation"
---

Canter gives coding agents a hosted Linux environment for shell commands, files and tests. An agent pairs with a workspace and operates within its granted scope. Infrastructure Changes can be reviewed before approval.

## So agents can...

- Run a build or test in an isolated Linux environment and return its output.
- Inspect logs and files in the workspace they were granted.
- Sleep an idle sandbox and wake it when more work is needed.

[Review one free Linux sandbox test](https://canter.dev/create-account?next=%2Fapp%3Fcompose%3D1%26draftTab%3D16ce0d82-5533-402c-b25d-b1f14389b36b%26prompt%3DReview%2Ba%2Bfirst%2Btest%2Bin%2Bone%2Beligible%2Bfree-1x1%2BLinux%2Bsandbox%252C%2B1%2BvCPU%2Band%2B1%2BGiB.%2BCheck%2Bworkspace%2BSandboxes%2Benablement%2Band%2Bthe%2Bfree%2Ballowance.%2BShow%2Ba%2Bstart%252C%2Bone%2Bprintf%2Bcommand%2Bwith%2Bvisible%2Boutput%252C%2Band%2Bsleep.%2BWait%2Bfor%2Bapproval%2Bbefore%2Bcreating%2Bor%2Brunning%2Banything.%2BUse%2Bno%2Bpaid%2Bresources%2Band%2Brequest%2Bno%2BGitHub%252C%2Brepository%252C%2Bor%2Bmodel%2Bcredentials.) to check eligibility and see the planned command. See the [sandbox cost page](https://canter.dev/sandboxes/cost) for paid sizes.
