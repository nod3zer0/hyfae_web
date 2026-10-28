---
title: "Relay Negotiation"
date: 2026-02-27
weight: 30
summary: "How friends discover and agree on shared Nostr relays through P2P negotiation."
---

## The problem

Friends may use different Nostr relays. Without coordination, Alice and Bob might never see each other's posts even if they're friends.

## The solution

Friends negotiate which relays to use via the P2P layer:

```
Alice                                    Bob
  |                                       |
  |-------- RelayExchange --------------->|
  |  ["wss://relay1.io", "wss://relay2"]  |
  |                                       |
  |<------- RelayExchange ----------------|
  |  ["wss://relay3.io"]                  |
  |                                       |
  |  (No overlap! Alice proposes relay1)  |
  |                                       |
  |-------- RelayProposal --------------->|
  |  {id: "abc", url: "wss://relay1.io"}  |
  |                                       |
  |<------- RelayResponse ----------------|
  |  {id: "abc", accepted: true}          |
  |                                       |
  |  (Both now use relay1 for sync)       |
```

## Protocol messages

```protobuf
message RelayExchange {
    repeated string nostr_relay_urls = 1;
}

message RelayProposal {
    string proposal_id = 1;
    string nostr_relay_url = 2;
    string reason = 3;
}

message RelayResponse {
    string proposal_id = 1;
    bool accepted = 2;
    string counter_relay_url = 3;
}
```

## Convergence algorithm

The negotiation creates emergent relay convergence:

1. Friends exchange their relay sets
2. If no overlap, one side proposes a relay
3. Proposals score relays by: friend coverage, latency, uptime
4. Accepted relays are added to both sets
5. Friend groups naturally cluster on 2-4 shared relays

Over time, tightly-connected friend groups converge on the same small set of relays without any central coordination.

## User-hosted relays

With the embedded relay feature, any user can host a relay for their friends:

```sh
./bin/hyfae -host-relay -relay-mode friends_only
```

When you host a relay, it becomes a natural convergence point:
- Your friends add your relay to their set
- Their friends may negotiate to join too
- Reduces dependence on public infrastructure

See [Architecture]({{< ref "docs/architecture" >}}) for more on relay modes (public/friends-only/private).
