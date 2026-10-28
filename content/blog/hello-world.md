---
title: "Why we're building Hyfae"
date: 2026-02-27
tags: ["announcement", "architecture"]
summary: "The forest was poisoned. So we went underground."
---

## The problem with the surface

Every major social network today follows the same pattern: a corporation owns the servers, the data, and the algorithm. They decide what you see, who you can reach, and when your account disappears. Your social connections are hostage to quarterly earnings.

We've watched platforms enshittify in real time. Feeds optimised for outrage instead of truth. Moderation policies that swing with political winds. APIs closed, third-party clients killed, data exports that conveniently lose everything important.

## Going underground

Hyfae takes a different approach, inspired by how mycelium networks function in nature. A forest's underground fungal network has no central server. Each node connects to its neighbours. When one path is cut, signals reroute through others. The network as a whole is more resilient than any single part.

We built Hyfae on two layers:

1. **A private P2P layer** where friends find each other and negotiate which relays to use. No central directory, no phone-number harvesting.
2. **Standard Nostr relays** for content distribution. Your posts flow through relays you and your friends choose. Anyone can run a relay.

This means your data lives on your devices first, relays are just caches. No company can deplatform you because no company controls the network.

## What's next

We're in early development. The core protocol is working: nodes can discover friends, negotiate shared relays, and exchange content through the Nostr network. We have a testbed for running local simulations with multiple nodes and mock relays.

Follow this blog for development updates, architecture deep-dives, and progress reports. Or better yet, check out the [source code](https://github.com/rceska/hyfae) and join us underground.
