---
slug: "kite"
name: "Kite Agent Passport"
description: "Agent identities and service payments with user-approved spending sessions or recurring allowances"
category: "agent-payment-financial-primitives"
tags:
  - "payments"
  - "stablecoins"
  - "identity"
websiteUrl: "https://gokite.ai"
pricing: "unknown"
classification: "agent-native"
entityType: "service"
developerName: "Kite AI"
docsUrl: "https://docs.gokite.ai/passport"
interfaces:
  - "web application"
  - "CLI"
  - "x402"
  - "Machine Payments Protocol"
deploymentModes:
  - "hosted"
  - "on-chain"
evidenceSources:
  - title: "Kite Agent Passport service overview"
    url: "https://docs.gokite.ai/"
    claim: "Kite identifies Agent Passport as a service giving agents their own identity, a funded wallet, user-defined spending rules, and activity records; building on Kite Chain is a separate path."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Install the Passport CLI and agent skills"
    url: "https://docs.gokite.ai/passport/install"
    claim: "Passport documents kpass installation for coding agents and setup for cloud agents, with email verification and passkey setup."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Passport service payments and activity"
    url: "https://docs.gokite.ai/passport/payments"
    claim: "Agents discover paid services, pay from a funded wallet through an allowance or approved session, and expose payment activity through the dashboard and CLI."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Passport allowance and sessions"
    url: "https://docs.gokite.ai/passport/payments/allowance"
    claim: "Passkey-approved recurring allowances cover paid API calls when no session exists or a session has expired. An exhausted session stops for user input; shopping requires a session. Allowances require wallet funds and are live-mode only."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Passport wallet funding"
    url: "https://docs.gokite.ai/passport/payments/funding"
    claim: "Funding uses a card purchase of USDC on Base or deposits of the specified stablecoin on supported networks, including Base, Polygon, Avalanche, Tempo, Solana, Robinhood and Arc."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Passport service provider guide"
    url: "https://docs.gokite.ai/passport/seller"
    claim: "The service provider guide documents x402 and Machine Payments Protocol payment integration with Passport-supported settlement networks."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Passport November 18, 2026 release"
    url: "https://docs.gokite.ai/changelog/2026/2026-11-18-release"
    claim: "The release removes Kite Chain from Passport deposits, payments and wallet sends."
    accessedAt: "2026-12-28"
    sourceType: "official-release-notes"
  - title: "Passport December 4, 2026 release"
    url: "https://docs.gokite.ai/changelog/2026/2026-12-04-release"
    claim: "The release adds guest-checkout card-form payments using the user's own linked card within an approved budget."
    accessedAt: "2026-12-28"
    sourceType: "official-release-notes"
  - title: "Passport issued scoped-card guide"
    url: "https://agentpassport.ai/quickstart/scoped-cards.html"
    claim: "The separate issued scoped-card rail is documented with a card application, issuer-managed identity verification and a separate funded card reserve; these are not blanket prerequisites for every card-payment path."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
classificationRationaleMd: "Kite Agent Passport treats the autonomous agent as a first-class identity and payment participant, with delegated budgets through approved sessions or recurring allowances."
bestForMd: "Agents that need user-authorized budgets for paid APIs and services, with recurring allowances for routine calls or scoped sessions for task-specific spending and shopping."
limitationsMd: "Wallet-funded calls need a stablecoin balance and an approved allowance or session. Allowances are live-mode only, not sandbox; new sessions require passkey approval, and shopping always needs a session. Issued scoped cards have separate application, issuer-managed identity verification and reserve funding requirements; guest checkout with a user's own linked card is a distinct documented path within an approved budget, not evidence of unrestricted or verification-free access."
unknownsMd: "The reviewed sources do not establish Passport's product-wide pricing or fee schedule; funding and third-party transaction costs are not its product pricing. Linked-card verification requirements, regional eligibility and universal card availability remain unestablished. The issued scoped-card guide is undated and sits under the legacy quickstart path; it is used only for that rail's prerequisites, not current wallet funding or availability. Documentation review does not establish custody, security or universal interoperability guarantees."
verificationLevel: "documentation-reviewed"
logoUrl: "https://www.google.com/s2/favicons?sz=64&domain_url=https://gokite.ai"
ogImageUrl: "https://gokite.ai/preview-newkiteai.png"
sortOrder: 10
---

Kite Agent Passport is the service an operator adopts to give agents their own identity and let them pay for services under user-approved spending limits. The documented workflow uses the kpass CLI and Passport dashboard to set up agents, fund a wallet, authorize spending and review activity. This listing covers Passport, not the wider Kite blockchain architecture.

## Features

- Agent identity and delegated budgets for service payments
- Paid-service discovery and documented x402 and Machine Payments Protocol integrations
- Passkey-approved sessions with per-payment limits, total budgets and expiry, or recurring allowances for routine paid API calls
- Dashboard and CLI activity records for completed payments and session spending

## Spending authority and payment rails

A live-mode allowance is approved once and renews on its chosen schedule. An active approved session pays first. If it expires or no session exists, an eligible paid API call can use the allowance without another prompt. An exhausted session stops and asks the user rather than silently falling back; an unavailable or insufficient allowance also requires user input. Allowances still require wallet funds, and shopping checkouts always require a session.

Passport's funding guide lists chain-specific stablecoin deposits on Base, Polygon, Avalanche, Tempo, Solana, Robinhood and Arc, plus card purchases of USDC on Base. These are supported settlement networks, not a requirement to use Kite Chain: the November 18, 2026 release explicitly removed Kite Chain from Passport deposits, payments and sends. Use the current funding guide, not the obsolete quickstart's Kite Chain instructions.

Card paths are distinct. The issued scoped-card guide describes a separate application, issuer-managed identity verification and funded card reserve. The December 4, 2026 release separately documents guest-checkout card forms using the user's own linked card within an approved budget. That does not establish verification-free access or availability for every user, region or merchant.

## So agents can...

- Pay for APIs and services from a funded Passport wallet within approved spending authority
- Use a recurring allowance for routine paid calls or request a scoped session for a specific task
- Review service-payment activity through the CLI and dashboard
