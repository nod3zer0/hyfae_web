---
title: "Identita a místní data"
description: "Nostr klíče, obnovovací fráze, šifrované zálohy, podepisování v prohlížeči, pozice účtů a hranice ochrany místních dat."
weight: 70
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/docs/using.md#create-or-restore-an-identity"
sourceLabel: "docs/using.md — Vytvoření nebo obnovení identity"
---

Sociální identita Hyfae je pár Nostr klíčů secp256k1. Neexistuje účetní server Hyfae ani
podpora, která by vaše přihlašovací údaje mohla resetovat.

## Vytvoření, obnovení nebo import

Obrazovka výběru účtu podporuje:

- vytvoření identity chráněné místním heslem;
- obnovení **obnovovací fráze NIP-06**;
- import **šifrované zálohy klíče NIP-49**;
- použití kompatibilního **rozšíření pro podepisování NIP-07 v prohlížeči**.

Uchovejte obnovovací materiál v soukromí a dostupně. Obnovení klíče obnoví identitu, ne
každou položku místního obsahu nebo každý záznam odeslané zprávy.

Vyřazený duální model identity Nostr/Yggdrasil není součástí aktuální aplikace.

## Pozice účtů jsou místní záznamy úschovy

Zařízení může držet více pozic účtů a mazat je samostatně. Pozice obsahuje stav místní
úschovy a úložiště; není serverovým účtem.

Smazání pozice po potvrzení odstraní její místní zapečetěný klíč, databázi, média v mezipaměti
a uložené přihlášení. Nemůže odvolat již publikované události ani odstranit klíč uložený
v externím rozšíření.

## Co heslo chrání

Nativní klíče identity jsou zapečetěné ochranou založenou na hesle. Úschova v prohlížeči může
také používat IndexedDB/OPFS, volitelný režim „zůstat přihlášen“ s heslem zabaleným
neexportovatelným klíčem prohlížeče nebo externího podepisovatele NIP-07.

**Heslo nešifruje databázi obsahu.** Příspěvky v mezipaměti, datové části oznámení a těla
soukromých zpráv v SQLite nejsou šifrované na úrovni aplikace. Oddělenými a nezbytnými
kontrolami jsou sandboxing zařízení, ochrana profilu prohlížeče a šifrování celého disku.

## Veřejné důkazy nejsou soukromé

Příspěvky, sledování, sdílení důvěry, hodnocení a mnoho signálů moderace jsou veřejné podepsané
události. Sdílení důvěry může odhalovat úsudky o jiných účtech i sociální spojení. Zapečetěný
soukromý klíč z těchto publikovaných důkazů nedělá anonymní.

## Hranice telemetrie

Pokud do sestavení není zkompilovaný koncový bod telemetrie, klient žádnou telemetrii neodesílá.
Pokud je koncový bod nastavený, sdílení pro studii začíná zapnuté a lze jej vypnout v Diagnostice;
vypnutí zahodí čekající události.

Povolená data studie mohou zahrnovat názvy obrazovek nebo operací, časová razítka, hostitele
relé, pseudonymní strukturu grafu, štítky/skóre důvěry a počty místní aktivity. Dynamické
diagnostické řetězce mohou také obsahovat identifikátory nebo text ovlivněný uživatelem.
„Bez obsahu již z principu“ proto není přesná záruka.

Před použitím běžného účtu s citlivými daty si přečtěte [Omezení](../limitations/).
