---
title: "Architecture"
description: "The current Flutter interface, shared Go engine, per-account SQLite storage, relay event plane, and WebRTC media plane."
weight: 50
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/docs/architecture.md"
sourceLabel: "docs/architecture.md"
---

Hyfae is a client-side application with two main code layers: a Flutter interface and
a shared Go engine. It does not require a Hyfae-operated application server.

## System shape

```text
Flutter screens and Riverpod providers
                │ JSON requests / async events
        native C FFI or browser worker
                ▼
Go engine: scheduler + registered modules
        │                    │
per-account SQLite       relay / media planes
                             │
              Nostr relays · WebRTC peers · HTTP/Blossom
```

Native builds link the Go engine through a C ABI. Browser builds compile it to
WebAssembly and use a worker/JavaScript bridge. The interface and engine exchange JSON
messages; there is **no HTTP server between them**.

Runtime evidence is strongest on Linux and Chromium. Build paths or runner directories
for other platforms are not equivalent to runtime verification.

## Flutter interface

The `frontend/lib/` tree contains presentation and platform integration:

- account gate, recovery, multiple account slots, and first-run flow;
- feed, comments, ratings, moderation, profile, search, calendar, and settings surfaces;
- engine request/provider conventions and asynchronous event handling;
- native FFI loading and the browser worker bridge;
- English and Czech localization.

Providers use the shared `EngineHelper` contract rather than calling the low-level
engine transport directly.

## Go engine and modules

The composition root opens identity and storage, constructs network planes, and
registers modules. An operation is a typed `(module, operation, payload)` request with
a response or asynchronous events.

The scheduler prioritizes commands and interactive work, supports exact-request
coalescing, latest-wins supersession, cancellation, and bounded admission.

Current module areas include identity, profiles, follows, posts, comments, ratings,
moderation, topics, relays, search, media, retention, storage, DMs, notifications,
calendar, sync, circles, and mailbox. The generated
[API contract](https://github.com/nod3zer0/hyfae_v2/blob/main/frontend/BACKEND_API.md)
is the canonical operation and field list.

## Local storage

Each account slot has its own SQLite database with FTS5 search. Native builds use a
pure-Go SQLite driver; the browser uses its SQLite/OPFS path. Stored records include
content, trust evidence, moderation, retention, network state, media, messages, and
notifications.

Identity keys have a separate sealed-custody path. **The content database is not
application-layer encrypted**, and cached private messages do not inherit the key
passphrase's protection.

## Event and media planes are separate

**Nostr relays carry all event traffic:** posts, comments, ratings, trust shares,
moderation, DMs, backfill coordination, and WebRTC signaling.

**Media bytes use a different ladder:** local verified chunks, relay-signaled WebRTC,
then HTTP/Blossom fallback. Relays carry discovery and session signaling, not the media
body itself.

Direct WebRTC transfer of arbitrary Nostr events and the native
Yggdrasil/libp2p/Bitswap transport are retired. Surviving names such as `p2p_` in the
schema or “swarm” in WebRTC code do not mean those old transports still run.

## Current source invariants

1. No UI-local HTTP server.
2. Signed events and verified content bytes retain their identity.
3. Every post has at least one tag.
4. Module capabilities stay behind the registry and generated API contract.
5. Agreement is never fabricated; only Quality evidence propagates under damping.
6. Relays carry events; WebRTC carries media bytes.

For diagrams, schema notes, and class-level references, start with the canonical
[diagram guide](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/diagrams.md).
