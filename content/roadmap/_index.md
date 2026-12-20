---
title: "Current priorities"
description: "Consolidation, human testing, interoperability, and research questions that remain open."
layout: "roadmap"
---

This roadmap follows the current prototype and thesis evaluation. It replaces the
retired pre-v3 transport and product plan. Items are directions, not delivery promises.

## Correctness and consolidation
<!-- status: active -->

- [ ] Fix DM duplicate IDs, repeated-body notification suppression, and missing delivery state/retry.
- [ ] Close documented redirect and DNS-rebinding gaps in remote media retrieval.
- [ ] Improve NIP-10 thread and NIP-17 direct-message interoperability.
- [ ] Produce stable signed release artifacts and broaden device/browser runtime validation.

## Human evaluation
<!-- status: active -->

- [ ] Test whether people can enter Quality and Agreement efficiently and understand the distinction.
- [ ] Study hidden/blurred content, trust explanations, and notification filtering with real participants.
- [ ] Measure whether relay-failure recovery is understandable outside a deterministic demo.

## Research validation
<!-- status: planned -->

- [ ] Replicate population experiments with more seeds and realistic network conditions.
- [ ] Test combined campaign remedies and adaptive adversaries.
- [ ] Investigate counter-speech demotion and notification floods documented in the evaluation.

## Integration with the Nostr ecosystem
<!-- status: planned -->

- [ ] Review evolving clients and NIPs for concrete reuse and compatibility opportunities.
- [ ] After user testing, decide whether to contribute the useful mechanisms to an established client or keep Hyfae focused on them.
