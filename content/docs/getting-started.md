---
title: "Getting Started"
date: 2026-02-27
weight: 20
summary: "Build and run Hyfae nodes, connect them as friends, and exchange messages."
---

## Prerequisites

| Tool | Minimum version | Notes |
|------|----------------|-------|
| Go | 1.25 | `go.mod` declares `go 1.25.6` |
| `buf` or `protoc` | any | Only needed to regenerate protobuf code |

## Building

```sh
# Generate protobuf code + build all binaries
make

# Or build individually
make build-hyfae
make build-testbed

# Run tests
make test
```

Binaries are written to `bin/`.

## Running a node

```sh
./bin/hyfae [flags]
```

| Flag | Default | Description |
|------|---------|-------------|
| `-data` | `./data/hyfae` | Directory for BadgerDB storage |
| `-listen` | `[::1]:9001` | IPv6 TCP listen address |
| `-friends` | *(empty)* | Comma-separated `pubkey@address` list |
| `-host-relay` | `false` | Enable embedded Nostr relay |
| `-relay-addr` | `:9737` | Address for embedded relay |
| `-relay-mode` | `friends_only` | Relay access mode (public/friends_only/private) |

Each node prints its identity on startup:

```
Identity created from new seed
Nostr pubkey (npub): npub1abc...
Nostr pubkey (hex):  abc123...
Ed25519 pubkey:      def456...
P2P address:         [::1]:9001
Share with friends:  def456...@[::1]:9001
```

## Connecting two nodes

```sh
# Terminal 1 - Alice
./bin/hyfae -listen [::1]:9001 -data ./data/alice

# Terminal 2 - Bob (use Alice's Ed25519 pubkey)
./bin/hyfae -listen [::1]:9002 -data ./data/bob \
  -friends <alice-ed25519-pubkey>@[::1]:9001
```

## Hosting a relay for friends

```sh
# Run with embedded relay enabled
./bin/hyfae -host-relay -relay-mode friends_only

# Your friends can connect to: ws://your-ip:9737
```

## Using the testbed

The testbed spawns multiple simulated nodes in-process for local testing.

```sh
sudo ./bin/testbed
```

> Root may be required for network interface setup.

### Quick start

```
spawn 4                    # Create 4 nodes
mesh                       # Connect all as friends
nrelays 2                  # Spawn 2 mock Nostr relays
nostrconnect 0 ws://127.0.0.1:9700
nostrconnect 1 ws://127.0.0.1:9700
nostrpost 0 Hello world!   # Post via Nostr
nstats                     # Check relay stats
```

### Testing the full architecture

```
# Generate a complete random network
gennetwork 10 3 0.4 0.3 5 3 2
# 10 nodes, 3 relays, 40% friends, 30% trust, 5 forums, 3 circles, 2 relays/node

# Or step by step with quicknet
quicknet 5 3 0.3           # 5 nodes, 3 relays, 30% friend density

# Connect all nodes to all relays
relayurls                  # List available relay URLs
connectrelays              # Connect all nodes

# Test relay negotiation
showneg 0                  # Show node 0's negotiator state
showrelays 0               # Show which relays node 0 uses

# Test Nostr posting
nostrpost 0 "Hello from node 0!"
nostrpost 1 "Reply from node 1!"
nstats                     # See events on relays

# Test Web of Trust
trust 0 1 0.8              # Node 0 trusts node 1 at 0.8
showtrust 0                # Show node 0's trust relationships

# Test Discovery
joinforum 0 tech           # Node 0 joins "tech" forum
forums 0                   # List node 0's forums
discoverystats 0           # Show discovery statistics

# Test Circles
createcircle 0 "close-friends" 1 2 3   # Create circle with members
circles 0                  # List node 0's circles

# Test Cache
cachestats 0               # Show cache statistics
```

### Key testbed commands

| Command | Description |
|---------|-------------|
| `spawn N` | Create N nodes |
| `link A B` | Make A and B friends |
| `mesh` / `chain` / `ring` | Connect all nodes in topology |
| `nrelays N` | Spawn N mock Nostr relays |
| `nostrconnect # url` | Connect node to relay |
| `nostrpost # text` | Post via Nostr |
| `nstats` | Show relay statistics |
| `gennetwork [n] [r] [f] [t] [fo] [c] [rpn]` | Generate random network |
| `relayurls` | List mock relay URLs |
| `connectrelays` | Connect all nodes to relays |
| `trust # target score` | Set trust (-1.0 to 1.0) |
| `showtrust #` | Show trust relationships |
| `createcircle # name members...` | Create audience circle |
| `cachestats #` | Show cache statistics |
| `help` | Full command list |

## Configuration presets

Hyfae supports different deployment modes:

**Full node** (desktop/server):
```yaml
modules:
  p2p: true
  nostr: true
  trust: true
  files: true
  relay: true
  resilience: true
```

**Mobile client** (lightweight):
```yaml
modules:
  p2p: false
  nostr: true
  trust: true
  files: false
  relay: false
  resilience: true
  cache:
    max_size: 1GB
```

**Relay-only** (community server):
```yaml
modules:
  nostr: true
  relay: true
  # Everything else disabled
```

## Next steps

- Read the [Architecture Overview]({{< ref "docs/architecture" >}}) to understand the two-layer design
- Learn about [Identity]({{< ref "docs/identity" >}}) — how keys are derived
- Explore [Web of Trust]({{< ref "docs/trust" >}}) — how trust scoring works
- See [Applications]({{< ref "docs/applications" >}}) — what you can build
