---
title: "Data Resilience"
date: 2026-02-27
weight: 17
summary: "Relays are ephemeral. Users cache content, and the network rebuilds from the edges."
---

Nostr relays are ephemeral — they can disappear at any moment. Hyfae ensures your data survives through user-side caching and peer-to-peer backup.

## The problem

What happens when a relay goes down?

**Without resilience:**
- Posts disappear
- History is lost
- Network fragments

**With Hyfae:**
- Users have local caches
- Friends sync content P2P
- Network rebuilds when relays return

## Local caching

Every Hyfae node caches content locally:

| Content type | Cache priority | Retention |
|--------------|----------------|-----------|
| Own posts | Critical | Forever |
| Direct friends | High | 1 year |
| Friend-of-friend | Medium | 90 days |
| Matching Needs | High | Until Need expires |
| Random public | Low | 7 days |
| Blocked users | Never | - |

## Selective replication

Not everything gets cached. Hyfae only stores content that matches:

1. **Trust criteria** — From friends or trusted sources
2. **Interest criteria** — Matching your declared Needs
3. **Storage budget** — Within your configured limits

```
Incoming event
    │
    ├── From trusted friend? ──► Cache (high priority)
    │
    ├── Matches active Need? ──► Cache (high priority)
    │
    ├── Friend-of-friend? ──► Cache if space (medium)
    │
    └── Random stranger? ──► Usually skip
```

## Feed/leech tracking

Inspired by BitTorrent, Hyfae tracks contribution ratios:

| Ratio | Meaning | Effect |
|-------|---------|--------|
| > 2.0 | Net contributor | Priority sync, longer cache retention |
| 1.0 - 2.0 | Balanced | Normal treatment |
| 0.5 - 1.0 | Mostly leeching | Slightly lower priority |
| < 0.5 | Heavy leech | Lower priority under load |

**Unlike BitTorrent, this is soft** — leeches still get content, just with lower priority during high load.

## Relay seeding

When relays recover (or you join new ones), Hyfae re-uploads your cached content:

```
Relay comes back online
         │
         ▼
┌─────────────────────────────┐
│ Check local cache for:      │
│ • Your own posts            │
│ • High-priority friend posts│
│ • Content matching the relay│
└─────────────────────────────┘
         │
         ▼
    Batch upload to relay
    (rate-limited to be nice)
```

## P2P backup sync

For critical content, sync directly with trusted friends:

```
Alice                                    Bob
  │                                       │
  │──── SyncRequest (since: last_sync) ──►│
  │                                       │
  │◄─── Stream of events ─────────────────│
  │     (friend posts, reactions, etc.)   │
  │                                       │
  │  [Both now have each other's content] │
```

This works even when all relays are down.

## Storage management

Configure your cache budget:

```yaml
resilience:
  cache:
    max_size: 10GB
    eviction_policy: "lru_trust_weighted"
  budgets:
    own_content: 1GB
    friend_content: 5GB
    need_content: 2GB
    other: 2GB
```

When full, lowest-priority content is evicted first.

## Recovery scenario

Imagine all your relays go offline for a week:

1. **Day 1-7**: You continue posting locally + to friends via P2P
2. **Relays return**: Hyfae detects they're back
3. **Auto-seed**: Your cached week of content uploads to relays
4. **Friends help**: Others with overlapping caches also seed
5. **Network rebuilds**: Within hours, content is widely available again

The network has no single point of failure — it regenerates from the edges.

## Storage metrics

Track your cache health:

| Metric | Healthy | Warning |
|--------|---------|---------|
| Cache utilization | < 70% | > 90% |
| Eviction rate | < 1%/day | > 5%/day |
| Friend content ratio | > 50% | < 30% |
| Seeding success | > 80% | < 50% |
