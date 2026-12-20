---
title: "Limitations"
description: "Correctness, privacy, interoperability, platform validation, and research-evidence boundaries that matter before using Hyfae."
weight: 90
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/docs/limitations.md"
sourceLabel: "docs/limitations.md"
---

Hyfae is a research prototype. These boundaries should be visible before a tester or
reviewer has to discover them by accident.

## Product scope

The collaborative wiki/fact-check escalation system, market/bazaar surfaces,
Friendship protocol, and native Yggdrasil/libp2p/Bitswap transport are retired. Local
content addressing and WebRTC media transfer do not reintroduce those designs.

Hyfae does not establish objective truth, global reputation, production-ready
moderation, or proven resistance to disinformation. It is not a finished replacement
for established Nostr clients.

## Privacy and security

- **No anonymous transport:** relays, WebRTC peers, STUN/TURN infrastructure, and
  HTTP/Blossom hosts observe different network metadata. Tor and I2P are not implemented.
- **Public evidence:** posts, follows, ratings, trust shares, and many moderation
  signals are public signed events.
- **Local database:** identity keys are sealed, but cached content and DM bodies are
  not application-layer encrypted. Use device and full-disk protection.
- **Remote media:** attachments can be prefetched. Hash verification protects
  integrity, not IP privacy or total bandwidth.
- **Remote-request hardening:** documented redirect and DNS-rebinding gaps mean the
  prototype should not be deployed as an SSRF-hardened remote-content proxy.
- **Telemetry:** no endpoint compiled in means no telemetry. With an endpoint, study
  sharing starts on and can include behavioral metadata and dynamic diagnostic text.

## Direct messages

Current DMs use NIP-44/59 sealing around a Hyfae-specific rumor rather than full
NIP-17. Known implementation limits include:

1. possible duplicate IDs for identical sends within one second;
2. repeated message bodies that can suppress later notifications;
3. no persisted pending/published/failed delivery state or durable publication retry;
4. no sender-side relay copy for reconstructing sent history on another device;
5. plaintext message bodies in the local SQLite cache.

Do not treat chat as a finished, recoverable, interoperable private messenger.

## Platform and network validation

- **Strongest recorded runtime evidence:** Linux desktop and real Chromium against
  deterministic local infrastructure.
- **Android:** engine/media paths were exercised, but the final sweep did not verify
  the complete app runtime or produce a stable signed, updateable APK.
- **iOS/macOS:** runner files exist without equivalent recorded runtime evidence.
- **Windows:** a build path is not recorded Windows runtime validation.
- **Browser coverage:** Chromium testing is not a cross-browser compatibility matrix.
- **Network coverage:** hermetic and loopback relays do not prove current public-relay
  reachability, good behavior, or production scale.

## Research evidence

Simulation personas and formula-based beliefs are not human participants. Single runs
and limited replication do not support statistical generalization. Adaptive adversaries,
wide-area behavior, and real community moderation remain open.

The evaluation records negative as well as positive results: sustained-campaign
containment remained unmet, and some feed guards demoted corrections and counter-speech.
Isolated performance measurements are observations, not service-level guarantees.

## Recovery and availability

Keep a recovery phrase or encrypted key backup. No provider can reset your identity.
Restoring a key does not reconstruct every local record or sent DM.

Content held only by unavailable peers or relays can remain unavailable. Backfill and
media fallback improve the routes available to the client; neither guarantees global
lookup or permanent storage.

For exact source references and updates, read the canonical
[limitations document](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/limitations.md)
and [evaluation guide](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/evaluation.md).
