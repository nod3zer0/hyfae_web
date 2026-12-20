---
title: "Documentation"
description: "User workflows, trust and moderation concepts, architecture, protocol compatibility, and explicit limitations for the current Hyfae prototype."
showTableOfContents: false
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/docs/README.md"
sourceLabel: "docs/README.md"
---

Use this wiki to understand the **current implementation**. Older material about a
collaborative wiki, fact-check escalation, Yggdrasil, libp2p, and dual Nostr/Yggdrasil
identities describes retired designs, not the app you can open today.

## Start here

1. **[Try the demo](getting-started/#try-the-demo)** — inspect seeded local behavior without keys or public relays.
2. **[Learn the everyday workflows](getting-started/#use-a-regular-account)** — create or restore an identity, follow tags, post, comment, and rate.
3. **[Understand Quality, Agreement, and per-tag trust](trust/)** — the model behind feed ordering.
4. **[Read the limitations](limitations/)** — privacy, messaging, interoperability, and validation boundaries.

## Wiki map

| Guide | What it answers |
|---|---|
| [Getting started](getting-started/) | Demo, identity, first post, and development builds |
| [Feeds, tags & search](discovery/) | Topic communities, feed surfaces, local discovery, and events |
| [Ratings & per-tag trust](trust/) | What the two axes mean and how evidence is represented |
| [Viewer-local moderation](moderation/) | Flags, votes, curated lists, mute, block, and hidden content |
| [Architecture](architecture/) | Flutter, Go, SQLite, relays, native FFI, and browser WASM |
| [Relays, backfill & media](resilience/) | Event recovery and the three-step media fetch ladder |
| [Identity & local data](identity/) | Recovery phrases, encrypted backups, account slots, and storage boundaries |
| [Nostr interoperability](interoperability/) | Which protocols are reused and where compatibility stops |
| [Limitations](limitations/) | What is unfinished, unverified, or deliberately out of scope |

## Detailed source documentation

The implementation repository contains the fuller references and their update history:

- [Documentation index](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/README.md) — current, generated, protocol, and historical material.
- [User guide](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/using.md) — screen-by-screen workflows and caveats.
- [Architecture](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/architecture.md) — effective modules and data flow.
- [Custom protocol drafts](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/nips/README.md) — active event kinds, wire formats, and reused NIPs.
- [Architecture decisions](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/adr/README.md) — current decisions plus amendments and retirements.
- [Building](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/building.md) and [testing](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/testing.md) — reproducible development and verification commands.
- [Evaluation](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/evaluation.md) — test evidence, simulations, negative results, and their limits.
- [Reviewer guide](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/reviewer-guide.md) — a thesis-oriented source and demo walkthrough.

> **Claim boundary:** implemented mechanisms and simulation results do not prove
> production readiness, human usability, objective truth, or successful
> disinformation containment.
