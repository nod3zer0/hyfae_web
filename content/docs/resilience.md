---
title: "Relays, backfill & media"
description: "How Hyfae discovers relays, recovers missing signed events, and fetches verified media through local, peer, and HTTP routes."
weight: 60
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/docs/architecture.md#event-network"
sourceLabel: "docs/architecture.md — Event network and media plane"
---

Hyfae is relay-based, not a pure peer-to-peer event network. Relays carry every signed
event; direct peer connections are used for media bytes.

## Relay convergence

The network plane maintains relay health and coverage, then converges on useful relay
sets from social and topic evidence. A manually **pinned relay** remains in the target
set. This is ongoing selection, not a one-time relay-list choice.

Relay selection improves flexibility but does not guarantee that any public relay is
reachable, well behaved, or willing to store a given event.

## Two-phase event backfill

Backfill retrieves events missing from the local store:

1. **Discover:** publish a bounded request for the event IDs, author history, replies,
   or search results you want. Peers answer with identifiers they hold.
2. **Fetch:** request the original signed events you still need. Serving peers
   republish them through relay fulfillment.

Responses are bound to relay provenance observed by the responder, not a
requester-supplied destination. An open request is evidence that recovery is being
attempted, not proof that the content will be found.

Direct WebRTC event transfer is retired. Read the current
[content-request protocol](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/nips/content-requests.md)
for wire-level details.

## Media fetch ladder

Attachments are referenced by events, but their bytes travel separately:

1. **Local storage:** use already held, content-addressed chunks.
2. **WebRTC:** discover peers through relay-signaled messages and fetch media bytes.
3. **HTTP/Blossom:** fall back to a configured media host when peer retrieval is not
   enough. The mirror can also receive uploads.

Retrieved bytes must match the expected hash before adoption. This protects content
integrity; it does not make retrieval anonymous.

## Privacy and bandwidth boundaries

Relays, WebRTC peers, STUN/TURN infrastructure, and HTTP/Blossom servers can observe
different subsets of IP addresses, timing, identifiers, and requested content. Default
public TURN and Blossom configuration involves third-party services.

Incoming attachments may schedule background retrieval before you open them. Per-fetch
and cache limits do not constitute a total network-bandwidth budget. Setting the
mirror to `off` disables mirror upload/fallback but does not remove metadata exposure
from relays or WebRTC.

Remote retrieval also has documented redirect/DNS-rebinding hardening gaps. Do not
deploy this prototype as an SSRF-hardened remote-content proxy. See
[Limitations](../limitations/).

## Storage and retention

Settings expose physical storage, retention scopes, cache purges, media budgets, and
transport controls. Foreign content and rebuildable artifacts can be treated as a
refetchable cache; rediscovery is not guaranteed.

Logical deletion does not necessarily shrink SQLite files immediately. Object counts,
reusable pages, and physical compaction are separate concerns.
