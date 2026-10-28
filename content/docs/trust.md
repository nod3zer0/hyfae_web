---
title: "Web of Trust"
date: 2026-02-27
weight: 16
summary: "Multi-dimensional trust that varies by topic. Your network, your rules."
---

Hyfae implements a **multi-dimensional Web of Trust** where trust:
- Is **per-user** — everyone has their own view
- Varies **by topic** — trust in tech ≠ trust in politics
- Comes from **behavior** — derived from your interactions
- Is **transitive** — flows through your friend graph

## Trust dimensions

Trust isn't a single number. It's stored per topic:

| Topic | Your trust in Alice |
|-------|---------------------|
| `_global` | 0.7 (default) |
| `technology` | 0.9 |
| `politics` | 0.3 |
| `finance` | 0.6 |

When viewing content tagged `#politics`, Alice's posts are ranked lower. For `#programming`, they're boosted.

## Trust sources

Your trust in someone comes from three sources:

### 1. Explicit trust

You set it directly:
- **Close friend** — 1.0
- **Friend** — 0.7
- **Acquaintance** — 0.5
- **Just met** — 0.3
- **Unknown** — 0.0
- **Suspicious** — -0.5
- **Blocked** — -1.0

### 2. Behavioral trust

Derived from your interactions:

| Action | Trust change |
|--------|--------------|
| Like/positive reaction | +0.1 |
| Repost | +0.3 |
| Zap | +0.4 to +0.6 |
| Reply | +0.05 |
| Follow | +0.2 |
| Negative reaction | -0.1 |
| Mute | -0.3 |
| Block | -1.0 |

### 3. Inherited trust (transitive)

Trust flows from your friends' opinions:

```
You ──0.8──► Alice ──0.7──► Bob
                            ↓
Your inherited trust in Bob: 0.8 × 0.7 = 0.56
```

If multiple friends have opinions, they're weighted:
```
You ──0.8──► Alice ──0.7──► Bob
You ──0.6──► Carol ──0.9──► Bob

Inherited = (0.8×0.7 + 0.6×0.9) / 2 = 0.55
```

## Final score calculation

```
final_trust = 
    0.5 × explicit +
    0.3 × behavioral +
    0.2 × inherited
```

(Weights adjust if explicit trust isn't set)

## Feed ranking

Posts are ranked by author trust:

```go
score = trust_score 
      + recency_boost  // newer = higher
      + engagement_boost  // liked by trusted people = higher
```

| Trust range | Display behavior |
|-------------|------------------|
| ≥ 0.3 | Normal visibility |
| 0.0 to 0.3 | Slightly lower ranking |
| -0.3 to 0.0 | Collapsed by default |
| -0.7 to -0.3 | Hidden, "Show anyway" button |
| ≤ -0.7 | Fully hidden |
| = -1.0 (blocked) | Never shown, content not stored |

## Publishing trust opinions

You can share your trust opinions with friends:

```json
{
  "kind": 30078,
  "tags": [
    ["d", "trust-opinion:abc123:technology"],
    ["p", "<target_pubkey>"],
    ["topic", "technology"],
    ["score", "0.8"]
  ],
  "content": "Great technical knowledge"
}
```

**Privacy options:**
- **Public** — Anyone can see and inherit
- **Friends-only** — Only your friends inherit
- **Private** — Not published (local only)

## Trust decay

Trust scores decay over time without reinforcing signals:
- Behavioral: 60-day half-life
- Inherited: 90-day half-life
- Explicit: 1-year half-life (very slow)

This ensures your trust view stays current based on recent interactions.

## Benefits over centralized reputation

| Centralized | Web of Trust |
|-------------|--------------|
| One global score | Personalized to YOUR network |
| Fake review farms work | Strangers can't influence you |
| Platform controls visibility | You control your feed |
| Single point of manipulation | No central authority |
