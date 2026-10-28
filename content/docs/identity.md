---
title: "Identity System"
date: 2026-02-27
weight: 15
summary: "One seed phrase, two identities. BIP39 derives both P2P and Nostr keys."
---

Hyfae uses a **derived dual identity** system where a single BIP39 mnemonic seed generates two cryptographic keypairs.

## Why two identities?

| Identity | Algorithm | Optimized for |
|----------|-----------|---------------|
| **Ed25519** | EdDSA | P2P operations (faster, native to Yggdrasil) |
| **secp256k1** | Schnorr/ECDSA | Nostr compatibility (NIP-06) |

This gives you the best of both worlds:
- **Speed** — Ed25519 is ~3x faster for signing
- **Compatibility** — secp256k1 works with all Nostr clients
- **Single backup** — One seed phrase to remember

## Derivation paths

From a BIP39 mnemonic:

```
Master Seed (BIP39)
    │
    ├──► Ed25519:    m/44'/607'/0'/0'
    │    (P2P identity for Yggdrasil, DMs)
    │
    └──► secp256k1:  m/44'/1237'/0'/0/0
         (Nostr identity, NIP-06 compatible)
```

## Creating an identity

When you create a new identity, Hyfae:

1. Generates a random BIP39 mnemonic (24 words)
2. Derives the master seed using PBKDF2
3. Derives Ed25519 keypair (SLIP-0010)
4. Derives secp256k1 keypair (BIP32/NIP-06)

## Backup and recovery

Your identity is backed up as a **mnemonic phrase** (24 words):

```
abandon ability able about above absent absorb abstract absurd abuse ...
```

**Important:**
- Write down your mnemonic on paper
- Store it securely (not digitally)
- Anyone with these words can access your identity

To recover:
1. Enter your mnemonic in the app
2. Hyfae re-derives both keypairs
3. Your identity is restored

## Identity linking

To prove both keys belong to the same person, Hyfae publishes an **identity link** event:

```json
{
  "kind": 30078,
  "pubkey": "<nostr_pubkey>",
  "tags": [
    ["d", "identity-link"],
    ["ed25519", "<ed25519_pubkey>"],
    ["sig_ed25519", "<ed25519_signature_of_nostr_pubkey>"]
  ]
}
```

This creates bidirectional proof:
- Nostr key signed the event containing Ed25519 key
- Ed25519 key signed the Nostr key

## Key formats

| Format | Example | Used for |
|--------|---------|----------|
| Hex (Nostr) | `a1b2c3...` (64 chars) | API, internal |
| npub | `npub1abc...` | Displaying Nostr pubkey |
| nsec | `nsec1xyz...` | Exporting Nostr private key |
| Ed25519 hex | `def456...` (64 chars) | P2P operations |

## Multi-account support

Need multiple personas? Derive additional accounts from the same seed:

```
Account 0: m/44'/607'/0'/0' + m/44'/1237'/0'/0/0
Account 1: m/44'/607'/1'/0' + m/44'/1237'/1'/0/0
Account 2: m/44'/607'/2'/0' + m/44'/1237'/2'/0/0
```

All accounts share the same backup (one mnemonic).

## Security notes

- Never share your mnemonic or nsec
- Hyfae never transmits private keys over the network
- Keys are stored encrypted locally (Argon2 + XChaCha20)
- Use a passphrase for additional security (plausible deniability)
