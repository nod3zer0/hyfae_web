---
title: "Getting started"
description: "Open the local demo, create or restore a Nostr identity, and make your first tagged post."
weight: 10
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/docs/using.md"
sourceLabel: "docs/using.md"
---

Hyfae is an experimental Nostr client. The safest way to inspect it is the
deterministic local demo; a regular account connects to configured Nostr relays.

## Try the demo

1. [Open the browser client](https://nod3zer0.github.io/hyfae_v2/).
2. At the account gate, choose **Try the demo**.
3. Browse the seeded tags, posts, ratings, moderation states, media, and notifications.

The demo uses a separate deterministic account and an in-memory fake network.
Bootstrap relays are disabled. Resetting or deleting its account slot does not affect
another account.

**What the demo proves:** you can inspect the behavior of the real local engine
without keys or public infrastructure. **What it does not prove:** live delivery
between devices or the availability of any external relay.

## Use a regular account

At the account gate, choose one of the supported paths:

- **Create account** and set a local passphrase.
- Restore a **NIP-06 recovery phrase**.
- Import a **NIP-49 encrypted key backup**.
- In the browser, use a compatible **NIP-07 extension signer**.

Write the recovery phrase down and keep it private. There is no service provider that
can reset your identity for you. Restoring a key does not reconstruct every piece of
local content; in particular, sent direct-message history currently depends on the
sender's local database.

Hyfae supports multiple local account slots. Deleting a slot removes its local sealed
key, database, cached media, and saved sign-in after confirmation. It does not retract
events already published or delete a key held by a browser extension.

## Follow a topic and post

1. Open the tag surfaces to browse or subscribe to topics.
2. Compose a post and add **at least one tag**.
3. Publish it through the configured relays.
4. Open a post to read its NIP-22 comment thread or add a two-axis rating.

Tags are global, flat, ownerless topic communities—not moderated subreddits with an
owner. A **subscription** concerns content such as a tag or thread; a **follow**
concerns a person.

## Build the current source

Prerequisites include Go, Flutter, and platform-specific tools. See the canonical
[building guide](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/building.md) for exact
versions and native dependencies.

### Browser development build

```sh
make -C backend wasm
cd frontend
flutter pub get
flutter run -d chrome
```

### Linux development build

```sh
make -C backend all
cd frontend
flutter pub get
flutter run -d linux
```

The browser compiles the Go engine to WebAssembly. Linux links the same engine through
a native C ABI. There is no local HTTP server between the interface and engine.

## Which build am I running?

Open **Settings → About** and find the build stamp below the version. Include that
stamp and the platform tier in bug reports. `dev` identifies an unstamped development
build.
