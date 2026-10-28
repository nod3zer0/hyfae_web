---
title: "Applications"
date: 2026-02-27
weight: 40
summary: "What you can build on Hyfae's two-layer architecture."
---

Hyfae's two-layer design (P2P for private operations, Nostr for public content) enables a range of decentralized applications.

## Key primitives

| Primitive | What it does |
|-----------|-------------|
| **Friends / Web of Trust** | Curated list of trusted peers with transitive trust |
| **Multi-dimensional trust** | Trust varies by topic (tech, politics, finance) |
| **Needs** | Interest declarations that propagate through the network |
| **Selective Replication** | Only store content from friends or matching Needs |
| **User-Hosted Relays** | Anyone can run a relay for their community |
| **Zaps (NIP-57)** | Lightning Network payments native to Nostr |

## Marketplace (eBay/Craigslist alternative)

**Fit: Excellent**

| Feature | Implementation |
|---------|---------------|
| Listings | Nostr events with category tags |
| Discovery | Needs system — declare interest in categories |
| Private negotiation | P2P DMs over Yggdrasil |
| Payments | Zaps (Lightning Network) |
| Reputation | Web of Trust weighted reviews |
| Verified purchases | Zap receipts prove transaction |

The Web of Trust reputation is actually **better** than centralized ratings because it's personalized to your network. Fake review farms don't work — strangers can't influence your view.

## Reddit/Forum alternative

**Fit: Excellent** — Perhaps the best fit for Hyfae's architecture.

| Feature | Implementation |
|---------|---------------|
| Subreddits | Tags + Needs (`#programming`, `#gaming`) |
| Posts | Nostr kind 1 (text) or custom kinds |
| Comments | Reply events with `e` tag referencing parent |
| Upvotes | Reaction events (kind 7) |
| Karma | Web of Trust weighted (friends' votes count more) |
| Moderation | Relay-level filtering, community-hosted relays |

Needs act as emergent subreddits — declare interest in `#rust` and you'll see all posts tagged with it. Moderation is distributed: run your own relay with your own rules.

## Ride-sharing (Bolt alternative)

**Fit: Good** — Requires inverting the traditional matching model.

Traditional ride-sharing sends all data through a central server. Hyfae inverts this:

1. **Drivers broadcast** location with geohash tags (public Nostr events)
2. **Riders subscribe** to nearby area
3. **Matching happens client-side** — your app sorts by distance, trust, price
4. **Negotiation via P2P** — direct connection for details
5. **Payment via Zaps** — no 30% platform fee

| Phase | Method | Latency |
|-------|--------|---------|
| Driver discovery | Nostr relay | ~200ms |
| Matching | Local (client) | Instant |
| Negotiation | P2P Yggdrasil | ~100ms |
| Live tracking | P2P streaming | ~100ms |

**Benefits:** No platform fee, no surge pricing manipulation, rider sees ALL drivers, driver can't be "deactivated" by platform.

## Food delivery

Same architecture as ride-sharing:
- Restaurants publish menus (Nostr events)
- Drivers broadcast availability with geohash
- Customer matches locally, negotiates via P2P
- Payment via Zaps to restaurant + driver

## Module/plugin marketplace

**Fit: Excellent**

| Feature | Implementation |
|---------|---------------|
| Module metadata | Nostr events with version, hash, description |
| Discovery | Needs for `#hyfae-module` |
| Trust chain | Follow developers as friends → updates propagate |
| Code signing | Ed25519 signatures on all content |
| Large files | IPFS links in event metadata |
| Reviews | Web of Trust weighted ratings |

Developers publish module manifests. Users who follow a developer as a friend receive updates automatically. No central app store gatekeeping.

## Instagram Stories alternative

**Fit: Good**

| Feature | Implementation |
|---------|---------------|
| Image/video | Metadata in Nostr, media via IPFS |
| Ephemeral (24h) | `expiration` tag, relays auto-delete |
| Friends-only | P2P layer or FriendsOnly relay mode |
| Public stories | Regular Nostr posts |
| Reactions | Kind 7 reaction events |

**Privacy levels:**
1. Public — Post to any Nostr relay
2. Friends-only — Post to your hosted relay
3. Close friends — Send via P2P only

## Web of Trust reputation

All applications benefit from Hyfae's trust model:

```
You ──0.8──► Alice ──0.7──► Bob

Your trust in Bob's reviews: 0.8 × 0.7 = 0.56
```

- Reviews weighted by trust distance
- Friends-of-friends matter more than strangers
- **Sybil-resistant** — can't fake being in the trust graph
- No fake review farms
- Verified purchase via Zap receipts

## What doesn't fit well

| Application | Issue |
|-------------|-------|
| Real-time multiplayer games | Too much latency for frame-by-frame sync |
| High-frequency trading | Need sub-millisecond response |
| Large-scale video streaming | Need CDN infrastructure |

Hyfae is optimized for **social applications with moderate latency tolerance** — not real-time systems requiring <10ms response.
