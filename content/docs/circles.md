---
title: "Circles"
description: "RetroShare-inspired audience control for semi-private and private content"
weight: 60
---

Circles let you control who sees your content. Inspired by RetroShare, they're named groups that define audiences: "Close Friends", "Family", "Work", "Gaming Buddies".

## Privacy levels

| Level | Mechanism | Use case |
|-------|-----------|----------|
| **Public** | No restrictions | Normal posts anyone can see |
| **Circle-tagged** | Tag + client filtering | Semi-private, trust-based hiding |
| **Circle-encrypted** | Encrypted to members | Truly private, cryptographic |

```
Public          Circle-Tagged        Circle-Encrypted
────────────────────────────────────────────────────►
Anyone          Members see,         Only members can
can see         others can't         decrypt
                (relay has it)       (relay can't read)
```

## Built-in circles

Every user has automatic circles:

| Circle | Members | Use |
|--------|---------|-----|
| `all-friends` | All your friends | Default semi-private |
| `close-friends` | High-trust friends (>0.8) | Personal content |
| `self` | Just you | Private notes |

## Creating circles

Define a circle by publishing a Nostr event:

```json
{
  "kind": 30078,
  "tags": [
    ["d", "circle:gaming-buddies"],
    ["name", "Gaming Buddies"],
    ["description", "People I play games with"],
    ["p", "<pubkey1>"],
    ["p", "<pubkey2>"],
    ["settings", "invite:owner", "visibility:members"]
  ]
}
```

## Circle-tagged posts

Semi-private posts are tagged with circles. Clients filter based on membership:

```json
{
  "kind": 1,
  "tags": [
    ["circle", "close-friends"],
    ["circle", "family"]
  ],
  "content": "Just got engaged! 💍"
}
```

**How filtering works:**
- Post goes to relay normally
- Anyone subscribed receives it
- Client checks: "Am I in this circle?"
- Non-members' clients hide the post

This is "privacy by obscurity"—determined users with relay access could still see tagged content. Use encryption for true privacy.

## Encrypted posts

For sensitive content, encrypt to circle members:

```json
{
  "kind": 30078,
  "tags": [
    ["circle", "close-friends"],
    ["encrypted", "true"],
    ["key_epoch", "5"]
  ],
  "content": "<base64_encrypted>"
}
```

**How encryption works:**
1. Circle has a shared symmetric key (XChaCha20-Poly1305)
2. Key is wrapped/encrypted to each member's public key
3. Only members can unwrap the key and decrypt content

## Key management

When circle membership changes:

| Action | Key behavior |
|--------|--------------|
| Add member | Rotate key (new member can't read old content) |
| Remove member | Rotate key (removed member can't read new content) |
| Suspected compromise | Rotate key immediately |

Members receive their wrapped key via P2P direct message or public Nostr event encrypted to their pubkey.

## Posting workflow

```
┌─────────────────────────────────────────────────────────────────┐
│  New Post                                                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ Weekend hiking photos from Mt. Rainier                    │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                  │
│  Visibility:                                                     │
│  ○ Public (anyone)                                              │
│  ● Circles:                                                     │
│    ☑ Close Friends (12 people)                                  │
│    ☑ Family (8 people)                                          │
│    ☐ Work (45 people)                                           │
│    ☐ Gaming Buddies (23 people)                                 │
│                                                                  │
│  ☐ Encrypt (only circle members can read)                       │
│                                                                  │
│  [Post]                                                         │
└─────────────────────────────────────────────────────────────────┘
```

## Feed display

Posts show their visibility status:

| Icon | Meaning |
|------|---------|
| 🔒 | Encrypted content |
| 👥 | Circle-tagged (semi-private) |
| 🌐 | Public |

```
📝 Alice • Close Friends • 2h
Just got engaged! 💍 🔒
♥ 24   💬 8   ↗ 2
```

## Circle settings

| Setting | Options | Description |
|---------|---------|-------------|
| `invite` | owner / members / open | Who can add people |
| `visibility` | public / members / private | Who sees the circle exists |
| `encrypted_default` | true / false | Auto-encrypt posts to this circle |

## Integration with Web of Trust

Circles work with the trust system:

- **Auto-circles**: `close-friends` auto-populates from users with trust > 0.8
- **Trust context**: Circle posts can affect trust scoring ("positive engagement with friends")
- **Recommendations**: When you frequently interact with someone, app suggests adding them to circles

## Private relays

For maximum privacy, host a dedicated relay for circle content:

```yaml
relay:
  mode: circle
  circles:
    - id: close-friends
      members:
        - npub1...
        - npub2...
```

Only circle members can connect. Content never touches public relays.

## Security notes

- **Forward secrecy**: Old content stays encrypted with old keys—new members can't read history
- **Key rotation**: Automatic on membership changes; manual if you suspect compromise
- **Trust verification**: Only accept circle definitions from trusted (friended) users
- **Spoofing protection**: Circles are identified by owner + name; verify the owner

## See also

- [SPEC-CIRCLES.md](https://github.com/rceska/hyfae/blob/main/docs/SPEC-CIRCLES.md) — full technical specification
- [Content Discovery]({{< ref "docs/discovery" >}}) — finding forums and public content
- [Web of Trust]({{< ref "docs/trust" >}}) — how trust integrates with circles
