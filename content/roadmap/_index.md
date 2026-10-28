---
title: "Roadmap"
description: "Where Hyfae is headed. Phases, milestones, and what's next."
layout: "roadmap"
---

<!-- Edit this file to update the roadmap. Each phase is an h2, each milestone is a list item. -->
<!-- Prefix done items with [x] and pending with [ ]. -->

## Phase 1: Foundation
<!-- status: complete -->

Core protocol and proof of concept.

- [x] Dual identity system (Ed25519 + secp256k1)
- [x] Derived identity from BIP39 seed (single backup)
- [x] Friend management with bidirectional requests
- [x] NIP-01 compatible event signing and verification
- [x] WebSocket relay client with reconnection
- [x] Multi-relay connection pool
- [x] BadgerDB storage with multi-indexing
- [x] Interactive testbed TUI
- [x] Mock Nostr relay for testing
- [x] Embedded relay (user-hosted) with access control
- [ ] Comprehensive test coverage
- [ ] CI/CD pipeline

## Phase 2: Relay & Negotiation
<!-- status: complete -->

Automated relay discovery and convergence.

- [x] P2P relay URL exchange between friends
- [x] Relay proposal/response protocol
- [x] Convergence algorithm (friend coverage scoring)
- [x] Embedded Nostr relay with persistence
- [x] Relay access modes (public/friends-only/private)
- [ ] Relay health monitoring and scoring
- [ ] Automatic relay failover

## Phase 3: Web of Trust
<!-- status: active -->

Multi-dimensional trust and reputation.

- [ ] Per-topic trust scores
- [ ] Explicit trust UI ("close friend", "just met", etc.)
- [ ] Behavioral trust signals (reactions, reposts, zaps)
- [ ] Inherited trust (transitive from friends)
- [ ] Trust-weighted feed ranking
- [ ] Shadow-ban thresholds based on trust
- [ ] Trust opinions publishing

## Phase 4: Data Resilience
<!-- status: active -->

Caching, replication, and network recovery.

- [ ] Local content cache with selective replication
- [ ] Feed/leech ratio tracking (soft reciprocity)
- [ ] Relay seeding (re-upload when relays recover)
- [ ] P2P backup sync with friends
- [ ] Eviction policies (trust-weighted LRU)
- [ ] Storage budgets and quotas

## Phase 5: Transport & Connectivity
<!-- status: planned -->

Real-world connectivity beyond localhost.

- [ ] Yggdrasil transport integration
- [ ] NAT traversal via Yggdrasil overlay
- [ ] Tor/I2P optional transport
- [ ] Mobile-optimized connection strategy
- [ ] Connection resumption after network changes

## Phase 6: Large Files
<!-- status: planned -->

IPFS and BitTorrent integration.

- [ ] File announcement events
- [ ] IPFS pinning and retrieval
- [ ] BitTorrent/magnet link support
- [ ] Auto-pinning from trusted users
- [ ] Encrypted file sharing

## Phase 7: User Experience
<!-- status: planned -->

From protocol to product.

- [ ] Nostromo Flutter frontend integration
- [ ] gRPC/REST API for frontends
- [ ] User onboarding flow
- [ ] Friend discovery UX
- [ ] Content feed with trust-based ranking
- [ ] Direct messaging via P2P
- [ ] Group chat support

## Phase 8: Ecosystem
<!-- status: future -->

Applications and community growth.

- [ ] Modular plugin system
- [ ] Community-hosted relay toolkit
- [ ] Forum/Reddit-style application
- [ ] Marketplace primitives
- [ ] Developer documentation and SDK
- [ ] Third-party client support
