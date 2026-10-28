---
title: "Architecture Overview"
date: 2026-02-27
weight: 10
summary: "Two layers, one network. P2P privacy underground, Nostr content above."
---

Hyfae is a decentralized social network that combines **P2P for private operations** with **Nostr for public content**.

## Two-layer design

| Layer | Protocol | Purpose |
|-------|----------|---------|
| **P2P Layer** | gRPC over Yggdrasil/i2p/Tor | DMs, friend requests, relay negotiation, small groups |
| **Nostr Layer** | NIP-01 WebSocket | Public posts, forums, reactions, zaps |

```
┌─────────────────────────────────────────────────────────────────┐
│           P2P Layer (Yggdrasil / i2p / Tor)                     │
│                                                                 │
│   Alice ←── DMs, negotiate relays ──→ Bob                       │
│         (encrypted, private, direct)                            │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│               Nostr Relays (WebSocket)                          │
│                                                                 │
│   ┌─────────────────┐    ┌─────────────────┐                   │
│   │ wss://relay1    │    │ Alice's Relay   │                   │
│   │  Public room    │    │ Friends only    │                   │
│   └─────────────────┘    └─────────────────┘                   │
│                                                                 │
│   (Standard NIP-01 — works with Damus, Amethyst, etc.)         │
└─────────────────────────────────────────────────────────────────┘
```

## Derived dual identity

One BIP39 seed phrase generates both cryptographic identities:

| Identity | Algorithm | Derivation Path | Purpose |
|----------|-----------|-----------------|---------|
| **P2P** | Ed25519 | `m/44'/607'/0'/0'` | gRPC auth, DMs, Yggdrasil |
| **Nostr** | secp256k1 | `m/44'/1237'/0'/0/0` | Events, relays, zaps |

**Benefits:**
- Single backup (one seed phrase)
- Ed25519 is faster (better for P2P)
- secp256k1 for Nostr ecosystem compatibility
- Keys are mathematically linked (can prove ownership of both)

## Multi-dimensional Web of Trust

Trust isn't binary — it varies by topic:

```
┌─────────────────────────────────────────────────────────────────┐
│  Your trust in Alice                                            │
│                                                                 │
│  Global:      [========|--] 0.8                                │
│  Technology:  [=========|-] 0.9                                │
│  Politics:    [====|------] 0.4                                │
│  Finance:     [======|----] 0.6                                │
└─────────────────────────────────────────────────────────────────┘
```

**Trust sources:**
- **Explicit** — You set it ("close friend", "just met", etc.)
- **Behavioral** — Derived from your interactions (reactions, reposts)
- **Inherited** — Flows from friends' opinions (Web of Trust)

Trust scores influence:
- Feed ranking (higher trust = more visible)
- Shadow-ban thresholds (low trust = collapsed/hidden)
- Content replication (only cache trusted content)

## Data resilience

Relays are ephemeral — they can disappear anytime. Hyfae ensures data survives:

| Mechanism | What it does |
|-----------|--------------|
| **Local cache** | Store content from friends and interests locally |
| **Selective replication** | Only cache content matching trust/interest criteria |
| **Feed/leech tracking** | Soft incentives for contributing (BitTorrent-inspired) |
| **Relay seeding** | Re-upload cached content when relays recover |
| **P2P backup** | Direct sync with trusted friends |

When relays go down, users collectively rebuild the network from their caches.

## User-hosted relays

Any node can host an embedded Nostr relay:

| Mode | Who can read | Who can write |
|------|--------------|---------------|
| **Public** | Anyone | Anyone |
| **Friends-only** | Friends | Friends |
| **Private** | Owner only | Owner only |

Friends can "volunteer" their PCs to host relays for their group, reducing dependence on public infrastructure.

## Modular architecture

Components can be enabled/disabled based on needs:

| Preset | Use case | Modules |
|--------|----------|---------|
| **Full** | Desktop/server | All modules |
| **Mobile** | Lightweight client | Nostr, Trust, minimal caching |
| **Relay** | Community server | Nostr + Relay hosting |
| **Friend Relay** | Personal server | All + relay for friends |

## Storage

Events are stored in BadgerDB with multi-indexing:

| Index | Key Pattern | Purpose |
|-------|-------------|---------|
| Event by ID | `ne:<eventID>` | Direct lookup |
| Author index | `na:<pubkey>:<created_at>:<id>` | Events by author |
| Kind index | `nk:<kind>:<created_at>:<id>` | Events by type |
| Tag index | `nt:<tagname>:<tagvalue>:<id>` | Events by tag |
| Trust index | `trust::<owner>::<target>::<topic>` | Trust scores |

## Transport options

| Transport | Use Case |
|-----------|----------|
| **Clearnet WebSocket** | Standard Nostr relay connections |
| **Yggdrasil** | P2P negotiation, NAT traversal, DMs |
| **Tor/I2P** | Anonymity-required users |

## Implementation status

| Component | Status | Package |
|-----------|--------|---------|
| Dual Identity (Ed25519 + secp256k1) | ✅ Implemented | `pkg/identity` |
| Nostr Events & Relays | ✅ Implemented | `pkg/nostr` |
| Relay Negotiation | ✅ Implemented | `pkg/node` |
| Web of Trust | ✅ Implemented | `pkg/trust` |
| Discovery Cache | ✅ Implemented | `pkg/node` |
| Circles (audience control) | ✅ Implemented | `pkg/node` |
| Local Cache & Eviction | ✅ Implemented | `pkg/cache` |
| Feed/Leech Tracking | ✅ Implemented | `pkg/cache` |
| P2P Transport (Yggdrasil) | 🚧 In progress | — |
| IPFS File Integration | 🚧 Partial | `pkg/files` |

Full test coverage for all implemented components.
