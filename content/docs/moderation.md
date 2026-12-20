---
title: "Viewer-local moderation"
description: "Flags, votes, curated lists, mute and block controls, and why Hyfae moderation does not create a network-wide verdict."
weight: 40
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/CONTEXT.md#moderation"
sourceLabel: "CONTEXT.md — Moderation"
---

Hyfae has no platform-appointed moderator role. Users publish signed moderation
evidence; each reader's client decides which effects that evidence supports locally.
A relay operator can still choose what their own relay stores or serves.

## Flags and votes are proposals

A **flag** or **label** is a signed proposal about content, a person, media, or another
supported object. A **vote** supports or dissents from a flag. These are moderation
signals, not the same thing as a post's Quality or Agreement rating.

The reader's trust walk and settings determine whether a flag is shown as information,
prompts action, blurs, hides, or has another local effect. A flag does not delete the
target for everybody.

Open-vocabulary **label definitions** can describe meaning, valid targets, evidence
guidance, and a recommended typed effect. Recommendations are data, not executable
code. Viewer overrides and the local trust tally determine the actual effect.

## Mute and block are different

| Control | Local behavior |
|---|---|
| **Mute / hide** | Excludes matching records from local reads without the block tier's destructive purge semantics. |
| **Block** | The heavier verdict: depending on scope, refuses future ingest and can purge currently held matching records on that device. |

These controls affect the current device and account view. They do not issue a global
takedown. A hidden-content log records moderation effects applied on local surfaces.

## Curated moderation lists

Curators can publish signed, revisioned editorial views that reference existing person
reports. Proposals, responses, decisions, and forks coordinate curation without copying
the underlying report evidence.

Subscriptions and target exceptions remain viewer-local. No list has network-wide
authority, and a rejected proposal does not erase the original report.

## Inspect the local effect

Hyfae exposes flagger rosters, hidden-content history, trust breakdowns, and network
context so a reader can investigate why something changed. Network context summarizes
locally held follows, vouches, attestations, reports, disagreements, and list
endorsements. It is not a global reputation score or complete account history.

## Known social limits

The simulation evidence is not a human user study. Scripted and language-model-driven
personas cannot establish how real communities will flag, dissent, or respond to
moderation. Notification floods, incomplete campaign containment, and reduced
counter-speech visibility remain documented concerns.

See [Limitations](../limitations/) and the source
[evaluation](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/evaluation.md).
