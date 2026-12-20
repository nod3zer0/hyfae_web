---
title: "What Hyfae is—and what it is not"
date: 2026-12-20
tags: ["architecture", "project-status"]
summary: "A concise status update grounded in the current implementation and its documented limits."
---

Hyfae is now an experimental **Nostr client with topic-scoped trust and viewer-local
moderation**. The earlier native Yggdrasil/libp2p event network, dual identity model,
and collaborative wiki/fact-check surfaces are retired.

## Implemented in the current prototype

- tagged feeds and NIP-22 comment threads;
- separate Quality and Agreement ratings;
- per-tag trust evidence with uncertainty, decay, and bounded propagation;
- trust-aware flags and votes, local mute/block controls, and moderation inspection;
- relay convergence and two-phase missing-event backfill;
- local verified media, relay-signaled WebRTC, then HTTP/Blossom fallback;
- local FTS5 search, calendar events/RSVPs, notifications, and multiple account slots.

Flutter presents the interface. A shared Go engine runs through native C FFI or browser
WebAssembly, with per-account SQLite storage. Relays carry events; WebRTC carries media
bytes only.

## What remains unproven or unfinished

Hyfae is not production-ready or anonymous. NIP-10 thread and NIP-17 messaging
interoperability is partial, DMs have documented correctness limitations, and the local
content database is not application-layer encrypted. Linux and Chromium have the
strongest recorded runtime evidence.

The thesis simulations demonstrate viewer-specific behavior in tested configurations,
not human social outcomes. Sustained-campaign containment remained incomplete, and
some feed guards also demoted counter-speech.

Start with the **[documentation wiki](/docs/)**, read the explicit
**[limitations](/docs/limitations/)**, or inspect the
**[source and evaluation](https://github.com/nod3zer0/hyfae_v2)**.
