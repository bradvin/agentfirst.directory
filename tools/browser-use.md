---
slug: "browser-use"
name: "Browser Use"
description: "Stealth browser automation with persistent sessions for agents"
category: "web-browser-interaction-tools"
tags:
  - "browser"
  - "stealth"
  - "automation"
websiteUrl: "https://browser-use.com"
githubUrl: "https://github.com/browser-use/browser-use"
pricing: "paid"
classification: "agent-native"
entityType: "software-application"
developerName: "Browser Use"
docsUrl: "https://docs.browser-use.com/"
pricingUrl: "https://browser-use.com/pricing"
licenseUrl: "https://github.com/browser-use/browser-use/blob/main/LICENSE"
interfaces:
  - "Python SDK"
  - "command-line interface"
  - "cloud REST API"
  - "Chrome DevTools Protocol"
deploymentModes:
  - "local"
  - "self-hosted"
  - "managed cloud"
  - "on-premises (custom plan)"
evidenceSources:
  - title: "Browser Use open-source documentation — local and self-hosted agent library"
    url: "https://docs.browser-use.com/open-source/introduction"
    claim: "Browser Use documents a Python AI browser-automation library that can connect an LLM and run locally or self-hosted."
    accessedAt: "2026-09-03"
    sourceType: "official-documentation"
  - title: "Browser Use repository — SDK, CLI, cloud, and production caveats"
    url: "https://github.com/browser-use/browser-use"
    claim: "The maintained repository documents the Python agent and CLI, optional cloud service, supported local use, and resource-management reasons for using managed infrastructure at scale."
    accessedAt: "2026-09-03"
    sourceType: "official-repository"
  - title: "Browser Use pricing — usage-based cloud and enterprise terms"
    url: "https://browser-use.com/pricing"
    claim: "Managed cloud is pay-as-you-go with no subscription: credits start at $5, browser time costs $0.06 per hour billed by the minute, and home-IP proxy traffic costs $5/GB. The $1 signup credit for supported social sign-ins is one-time, not a recurring free allowance. Concurrency scales with total paid; enterprise offers custom terms and on-premises deployment."
    accessedAt: "2026-12-28"
    sourceType: "official-pricing"
  - title: "Browser Use profiles guide — regional persistence behavior"
    url: "https://docs.browser-use.com/cloud/browser/sticky-identity"
    claim: "For V4 cloud profiles in the US, cookie and localStorage changes reach the profile and other running browsers within about a second. In the EU, profiles save when the browser stops, up to about 30 seconds later. IndexedDB and sessionStorage are not saved."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Browser Use browser settings — configurable standalone lifetime"
    url: "https://docs.browser-use.com/cloud/browser/settings"
    claim: "V4 standalone cloud browsers accept a timeout of 1–240 minutes, defaulting to 60. Agent runs do not accept that timeout field; their post-run browser retention uses keepAlive instead."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Browser Use agent sessions — conversation continuity and browser retention"
    url: "https://docs.browser-use.com/cloud/agent/sessions"
    claim: "V4 agent browsers stop roughly two minutes after the last run by default. keepAlive accepts 120–14400 seconds, but free-plan and zero data retention projects always use 120 seconds, and agent browsers have a four-hour hard limit. A later follow-up can keep the conversation and files while receiving a fresh browser with the same settings and profile, not the old tabs."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Browser Use license — MIT"
    url: "https://github.com/browser-use/browser-use/blob/main/LICENSE"
    claim: "The open-source Browser Use repository is published under the MIT License."
    accessedAt: "2026-09-03"
    sourceType: "official-license"
verificationLevel: "documentation-reviewed"
classificationRationaleMd: "Browser Use supplies the model-driven browser agent loop itself, accepting goals and selecting browser actions through an LLM rather than only exposing a neutral browser-control primitive."
bestForMd: "Developers building agents that must navigate dynamic sites, complete multi-page workflows, reuse authenticated state, or scale browser sessions through either an open-source local runtime or managed cloud."
limitationsMd: "Local production use must account for Chrome memory and concurrency. V4 standalone cloud browser lifetime is configurable from 1–240 minutes (default 60). V4 agent browsers stop roughly two minutes after the last run by default; keepAlive can extend this within a four-hour hard limit, but free-plan and zero data retention projects always use 120 seconds. Conversation and files can continue with a fresh browser, not the old tabs. US profile cookie/localStorage updates sync while browsers run; EU profiles save on browser stop, up to about 30 seconds later. CAPTCHA handling and stronger fingerprinting are positioned as cloud capabilities rather than guarantees of the local library."
unknownsMd: "First-party speed, accuracy, stealth, proxy-coverage, and CAPTCHA claims were not independently benchmarked or hands-on tested for this record; success remains site- and model-dependent."
logoUrl: "https://www.google.com/s2/favicons?sz=64&domain_url=https://browser-use.com"
ogImageUrl: "https://browser-use.com/og/browser-use-og.png"
sortOrder: 20
---

Browser Use combines an open-source browser agent library with managed cloud infrastructure. Its current cloud offering emphasizes stealth browsers, persistent sessions and profiles, residential proxies, CAPTCHA solving, and both natural-language tasks and raw browser sessions.

The MIT-licensed open-source library is free; managed cloud usage is paid, with pay-as-you-go credits rather than a subscription. The $1 signup credit for supported social sign-ins is one-time, not a recurring free cloud allowance.

## Features

- Natural-language browser tasks that return structured data
- Stealth browsers with anti-detect fingerprinting and automatic CAPTCHA solving
- Residential proxies in 195+ countries with session-level location control
- Persistent sessions and profiles for login state and multi-step workflows
- Raw browser sessions over CDP for lower-level automation when needed

## So agents can...

- Fill forms, log in, and complete multi-page workflows on JavaScript-heavy sites
- Keep authenticated browser state across runs instead of starting fresh each time
- Handle protected sites that would otherwise block standard headless automation
