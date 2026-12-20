---
title: "Ratings & per-tag trust"
description: "Why Hyfae separates Quality from Agreement, and how viewer-specific evidence shapes feeds without creating a global reputation score."
weight: 30
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/docs/architecture.md#trust-feed-and-moderation"
sourceLabel: "docs/architecture.md — Trust, feed, and moderation"
---

Hyfae's central experiment is a **topic-scoped Web of Trust**. It asks whether local
trust evidence can help a reader order and moderate a feed without a platform-wide
reputation service. This is a research hypothesis, not proof that the model improves
human judgment.

## Two independent rating axes

A rating records two separate judgments about a post:

| Axis | Question | How Hyfae uses it |
|---|---|---|
| **Agreement** | Do I agree with this claim or position? | Displays a real stated position. It is not propagated or blended into a synthetic personal stance. |
| **Quality** | Is this content well-made, independently of whether I agree? | Contributes positive or negative evidence about the author in the relevant topic. |

This separation lets someone mark a careful argument as high quality while disagreeing
with it. Neither axis establishes objective truth.

## Trust is scoped by topic and viewer

Trust evidence belongs to a **person in a tag context**, viewed from a particular
reader's graph. Strong evidence about someone's fermentation posts does not
automatically make that person a trusted source about medicine.

Different readers can hold different evidence and therefore see different ordering or
moderation outcomes from the same public events.

## Evidence includes uncertainty

The engine represents positive and negative evidence counts with uncertainty, time
decay, and bounded damped propagation. That distinguishes “negative evidence exists”
from “there is not enough evidence yet.” Derived opinions are local views over that
evidence, not global reputation scores.

**Trust shares** are public signed events containing Quality evidence cells. Partial
slices publish changes; a verified complete refresh can also retract absent cells.
Because these events are public, they can reveal social judgments and connections.

## What affects a feed

Feed composition combines trust-aware inputs with traction and local read/impression
state. Traction is engagement-derived ordering evidence—not a global truth score.
Read posts may resurface, and backfill can add previously missing events.

Trust can also affect whether a moderation label is displayed or applied for the
current viewer. See [Viewer-local moderation](../moderation/).

## What trust does not mean

- No global “Alice is 92% trustworthy” score.
- No guarantee that highly trusted content is true.
- No fabricated Agreement based on what other people believe.
- No network-wide deletion authority.
- No demonstrated protection against every sustained manipulation campaign.

The thesis evaluation reports both viewer-specific outcomes and failure modes. In
particular, sustained-campaign containment remained incomplete, and some feed guards
also reduced counter-speech visibility. Read the canonical
[evaluation guide](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/evaluation.md)
before treating the model as a solution to disinformation.
