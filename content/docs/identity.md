---
title: "Identity & local data"
description: "Nostr keys, recovery phrases, encrypted backups, browser signers, account slots, and the limits of local data protection."
weight: 70
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/docs/using.md#create-or-restore-an-identity"
sourceLabel: "docs/using.md — Create or restore an identity"
---

A Hyfae social identity is a Nostr secp256k1 keypair. There is no Hyfae account server
and no support agent who can reset your credentials.

## Create, restore, or import

The account gate supports:

- creating an identity protected by a local passphrase;
- restoring a **NIP-06 recovery phrase**;
- importing a **NIP-49 encrypted key backup**;
- using a compatible **NIP-07 browser extension signer**.

Keep recovery material private and available. Restoring a key restores the identity,
not every item of local content or every sent-message record.

The retired dual Nostr/Yggdrasil identity model is not part of the current app.

## Account slots are local custody records

A device can hold multiple account slots and delete them individually. A slot contains
local custody and storage state; it is not a server-side account.

Deleting a slot removes its local sealed key, database, cached media, and saved
sign-in after confirmation. It cannot retract events already published or remove a
key held by an external extension.

## What the passphrase protects

Native identity keys are sealed with passphrase-based protection. Browser custody can
also use IndexedDB/OPFS, an optional browser-wrapped “stay signed in” arrangement, or
an external NIP-07 signer.

**The passphrase does not encrypt the content database.** Cached posts, notification
payloads, and direct-message bodies in SQLite are not application-layer encrypted.
Device sandboxing, browser-profile protection, and full-disk encryption are separate
and necessary controls.

## Public evidence is not private

Posts, follows, trust shares, ratings, and many moderation signals are public signed
events. Trust shares can reveal judgments about other accounts as well as social
connections. A sealed private key does not make this published evidence anonymous.

## Telemetry boundary

If no telemetry endpoint is compiled into the build, the client sends no telemetry.
When an endpoint is configured, study sharing starts on and can be disabled in
Diagnostics; disabling it drops pending events.

Enabled study data can include screen or operation names, timestamps, relay hosts,
pseudonymous graph structure, trust tags/scores, and local activity counts. Dynamic
diagnostic strings can also contain identifiers or user-influenced text. “Content-free
by construction” is therefore not an accurate guarantee.

Read [Limitations](../limitations/) before using a regular account with sensitive data.
