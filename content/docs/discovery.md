---
title: "Feeds, tags & search"
description: "How ownerless topic communities, feed surfaces, local search, and calendar events work in the prototype."
weight: 20
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/docs/using.md#feeds-and-tags"
sourceLabel: "docs/using.md — Feeds and tags"
---

## Tags are topic communities

Every Hyfae post requires at least one tag. Tags are flat and global: there is no tag
owner, hierarchy, or centrally assigned canonical spelling. They provide the topic
scope used by discovery and trust evidence.

Accepted **alias declarations** let a reader group equivalent spellings locally. This
does not rewrite signed events or force the same grouping on anyone else.

## Feed surfaces

The client provides Home, Friends, Discover, and Subscription feeds, plus Saved posts.
Default feed composition uses trust-aware inputs, **traction**, and local read or
impression state. Read posts may resurface.

A feed order is a viewer-local presentation, not a measure of factual accuracy. The
research evaluation also records cases where feed guards demoted corrections along
with the claims they were meant to contain.

## Discussion and saved work

- Comments use **NIP-22 kind-1111** events for replies to posts and other comments.
- A thread can be watched through a subscription.
- Saved posts remain available as a separate reading surface.
- Quotes let an author add commentary to another post.

Ordinary NIP-10 kind-1 replies from other clients are not reconstructed into the same
Hyfae thread model. See [interoperability](../interoperability/).

## Search is local-first

SQLite FTS5 searches **cached** posts, people, and tags on the current device. It is
not a complete index of every Nostr event. An empty result can mean the event has not
been retrieved, not that it was never published.

Profile and activity counts likewise describe locally held evidence, not a
network-wide census. The network map supports inspection and filtering of the local
social, trust, tag, and relay graph.

## Calendar events and RSVPs

The current model uses **NIP-52** time-based calendar events and RSVP responses. Event
details reuse the ordinary NIP-22 discussion thread. A personal Agenda includes events
authored by the viewer or marked accepted/tentative.

Place tags are discovery conventions, not verified geography. A geohash is added only
through an explicit GPS or OpenStreetMap choice, with approximate area precision by
default. Local proximity alerts work on first-ingest matches while the engine runs;
they are not remote push notifications or global attendance claims.
