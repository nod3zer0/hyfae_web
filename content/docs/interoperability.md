---
title: "Nostr interoperability"
description: "Which Nostr protocols Hyfae reuses, which behaviors are Hyfae-specific, and where another client may show a different result."
weight: 80
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/docs/limitations.md#nostr-interoperability-is-partial"
sourceLabel: "docs/limitations.md — Nostr interoperability is partial"
---

Using Nostr keys and relays does not automatically make two clients fully compatible.
Each client must understand the same event kinds and thread, message, and moderation
semantics.

## Reused protocols and event formats

| Area | Current behavior |
|---|---|
| Identity | NIP-06 recovery phrase, NIP-49 encrypted key backup, and browser NIP-07 signing |
| Posts | Signed kind-1 microblog notes with at least one Hyfae topic tag |
| Comments | NIP-22 kind-1111 comment threads |
| Follows | Public NIP-02 kind-3 follow lists |
| Calendar | NIP-52 time-based events and RSVPs |
| Event transport | Ordinary Nostr relays, discovery/coordination, and relay-based backfill |
| Media fallback | HTTP/Blossom; relay-signaled WebRTC is the peer path |
| Direct-message encryption | NIP-44/59 sealing around a Hyfae-specific rumor, not full NIP-17 |

Hyfae also uses custom draft protocols for trust, backfill, WebRTC signaling,
multidevice coordination, circles, and curated moderation. The
[custom protocol index](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/nips/README.md)
separates active kinds from retired assignments.

## Thread compatibility is partial

Hyfae comments use NIP-22. It does **not** reconstruct ordinary NIP-10 kind-1 replies
from other clients into the same `ReplyTo` thread model. The same conversation can
therefore look different across clients.

This is a compatibility limitation, not a claim that Hyfae unifies every Nostr thread.

## Direct messages are Hyfae-specific

Current DMs are not full NIP-17: they lack NIP-17 room tags, kind-10050 DM-relay
discovery records, and a separate gift wrap to the sender. Sent-message history depends
on the sender's local database rather than being reconstructed from relays.

The implementation also has documented duplicate-ID, notification-suppression, and
missing delivery-state/retry limitations. Treat chat as an unfinished prototype
surface, not a mature interoperable messenger.

## Moderation and trust are not universal scores

Other clients may implement NIP-32-style labels, mutes, reports, social-graph scoring,
or custom feeds without sharing Hyfae's exact per-tag subjective-trust model. A label
or score in one client should not be assumed to mean the same thing in another.

Hyfae's trust and moderation outcomes are viewer-local. They are not global verdicts
that every Nostr client will reproduce.

## Retired interoperability claims

The current app does not contain the old native Yggdrasil/libp2p/Bitswap transport,
collaborative wiki/fact-check escalation system, NIP-46 multidevice signing delegation,
or a payment/zap-based resource market.

For implementation-level compatibility work, use the source
[limitations guide](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/limitations.md)
and active protocol drafts rather than historical design documents.
