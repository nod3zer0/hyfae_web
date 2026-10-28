---
title: "Hyfae - The network grows beneath"
description: "A peer-to-peer social network with no Hyfae-operated servers. Content spreads over relays and your own node, and moderation is per viewer, never global."
---

{{< lead >}}
Public posts travel over ordinary Nostr relays. Whether you read one, and how
much you trust whoever wrote it, is decided on your device.
{{< /lead >}}

## What Hyfae actually does

| Concern | How it works |
|---------|--------------|
| **Transport** | Nostr relays you pick, plus Yggdrasil and libp2p between nodes. No server run by Hyfae. |
| **Identity** | One 24 word seed derives the keys. The sealed key file is Argon2id plus AES-256-GCM. |
| **Trust** | Two separate axes per author: how good their content is, and how much it agrees with you. |
| **Moderation** | Per viewer. Nothing is ever deleted for everyone. |
| **Long form** | An append only wiki with immutable revisions, reconciled by content hash. |

## What it does not do

No account recovery if you lose the seed. No Sybil resistance. No anonymity
transport, the relays see who published what. No global lookup of a username.

{{< button href="/docs/" >}}
Read the docs
{{< /button >}}
