---
title: "Docs"
description: "Technical documentation, architecture guides, and reference material for Hyfae."
---

Welcome to the Hyfae documentation. Start with the overview to understand the core architecture, then dive into specific topics.

## Getting started

- [Architecture Overview]({{< ref "docs/architecture" >}}) — the two-layer design and how it all fits together
- [Getting Started]({{< ref "docs/getting-started" >}}) — build, run, and connect your first nodes

## Core concepts

- [Identity System]({{< ref "docs/identity" >}}) — derived dual identity from BIP39 seed
- [Web of Trust]({{< ref "docs/trust" >}}) — multi-dimensional trust scoring by topic
- [Data Resilience]({{< ref "docs/resilience" >}}) — caching, replication, and feed/leech
- [Content Discovery]({{< ref "docs/discovery" >}}) — finding forums and content across relays
- [Circles]({{< ref "docs/circles" >}}) — audience control for semi-private and private content

## Deep dives

- [Relay Negotiation]({{< ref "docs/relay-negotiation" >}}) — how friends agree on shared relays
- [Applications]({{< ref "docs/applications" >}}) — what you can build on Hyfae

## Detailed Specifications

For implementation details, see the [specification documents](https://github.com/rceska/hyfae/tree/main/docs):

- `SPEC-IDENTITY.md` — Key derivation, backup, migration
- `SPEC-TRUST.md` — Trust algorithms, signals, feed ranking
- `SPEC-PROTOCOL.md` — P2P message formats, encryption
- `SPEC-NOSTR.md` — Event kinds, NIP compatibility
- `SPEC-RESILIENCE.md` — Caching, seeding, feed/leech
- `SPEC-FILES.md` — IPFS/BitTorrent integration
- `SPEC-API.md` — gRPC/REST API for frontends
- `SPEC-MODULES.md` — Modular architecture
- `SPEC-DISCOVERY.md` — Forum/content discovery
- `SPEC-CIRCLES.md` — Circles for audience control
