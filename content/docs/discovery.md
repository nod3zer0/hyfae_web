---
title: "Content Discovery"
description: "How users discover forums, topics, and content across Hyfae relays"
weight: 50
---

Content discovery lets you find forums and content you didn't know existed—without a central directory. It works through gossip: users announce what they know, relays aggregate it, and results are ranked by your Web of Trust.

## How it works

```
┌──────────────┐      ┌──────────────┐      ┌──────────────┐
│ Alice posts: │      │ Bob posts:   │      │ Carol posts: │
│ "I know      │      │ "I know      │      │ "I know      │
│ #rust-lang   │      │ #rust-lang   │      │ #gaming      │
│ #music"      │      │ #crypto"     │      │ #rust-lang"  │
└──────┬───────┘      └──────┬───────┘      └──────┬───────┘
       │                     │                     │
       └──────────────┬──────┴──────────────┬──────┘
                      ▼                     ▼
            ┌─────────────────────────────────────┐
            │         Nostr Relay                 │
            │                                     │
            │  Directory Index:                   │
            │  #rust-lang: Alice, Bob, Carol      │
            │  #music: Alice                      │
            │  #crypto: Bob                       │
            │  #gaming: Carol                     │
            └─────────────────────────────────────┘
                            │
                            ▼
            ┌─────────────────────────────────────┐
            │ Dave queries: "What forums exist?"  │
            │                                     │
            │ Results (trust-weighted):           │
            │ 1. #rust-lang (3 users, 2 friends)  │
            │ 2. #gaming (1 user, friend)         │
            │ 3. #music (1 user)                  │
            └─────────────────────────────────────┘
```

## Directory entries

Users periodically publish what forums and topics they participate in:

```json
{
  "kind": 30078,
  "tags": [
    ["d", "directory-entry"],
    ["forum", "rust-lang", "Rust programming discussions"],
    ["forum", "music-production", "Electronic music tips"],
    ["topic", "cryptocurrency", "General crypto discussions"]
  ],
  "content": "My known forums and content areas"
}
```

This is public information—anyone can see which forums you're part of.

## Trust-weighted results

When you search for forums, results aren't just sorted by popularity. Your Web of Trust influences ranking:

- Forums known by friends rank higher
- Forums from high-trust users get boosted
- Active forums (high post volume) score better

The result: you see forums that your network considers valuable, not just the most crowded ones.

**Example display:**

```
┌─────────────────────────────────────────────────────────────────┐
│  #rust-lang - Rust Programming                                   │
│                                                                  │
│  Known by 15 users:                                             │
│  • Alice (friend) ⭐                                            │
│  • Bob (friend-of-friend)                                       │
│  • 13 others                                                    │
│                                                                  │
│  Activity: High                                                 │
│  Recommended relay: wss://rust-relay.io                         │
│                                                                  │
│  [Join] [More info]                                             │
└─────────────────────────────────────────────────────────────────┘
```

## Forum metadata

Forums can have rich metadata published by participants:

| Field | Purpose |
|-------|---------|
| `name` | Human-readable display name |
| `description` | What the forum is about |
| `rules` | Community guidelines |
| `moderators` | Pubkeys of trusted moderators |
| `icon` | IPFS hash for forum icon |
| `activity` | High/medium/low posting rate |

## Relay recommendations

Users can recommend specific relays for specific content:

```json
{
  "kind": 30078,
  "tags": [
    ["d", "relay-recommendations"],
    ["relay", "wss://rust-relay.io", "rust", "Best for Rust content"],
    ["relay", "wss://music-relay.com", "music", "Music production"]
  ]
}
```

When you join a forum, your client can suggest relays where that forum is most active.

## Auto-discovery flow

1. You connect to a relay
2. Client fetches all directory entries
3. Builds local index, weighted by trust
4. Presents suggested forums based on your interests
5. When you join, publishes update to your directory entry

## Privacy notes

**What's public:**
- Which forums you participate in
- Your activity level (based on posts)
- Relay recommendations you make

**What's private:**
- Which forums you browse without posting
- Your trust scores for forum members
- Your exact subscriptions

You can always browse anonymously by not publishing a directory entry.

## See also

- [SPEC-DISCOVERY.md](https://github.com/rceska/hyfae/blob/main/docs/SPEC-DISCOVERY.md) — full technical specification
- [Web of Trust]({{< ref "docs/trust" >}}) — how trust weighting works
- [Circles]({{< ref "docs/circles" >}}) — controlling who sees your content
