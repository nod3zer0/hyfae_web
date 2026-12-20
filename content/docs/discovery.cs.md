---
title: "Feedy, štítky a hledání"
description: "Jak v prototypu fungují tematické komunity bez vlastníka, plochy feedů, místní hledání a kalendářní události."
weight: 20
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/docs/using.md#feeds-and-tags"
sourceLabel: "docs/using.md — Feedy a štítky"
---

## Štítky jsou tematické komunity

Každý příspěvek Hyfae vyžaduje alespoň jeden štítek. Štítky jsou ploché a globální:
nemají vlastníka, hierarchii ani centrálně přiřazený kanonický pravopis. Poskytují
tematický rámec pro objevování a důkazy důvěry.

Přijaté **deklarace aliasů** umožňují čtenáři místně sdružit ekvivalentní pravopisy.
Nepřepisují podepsané události ani stejné sdružení nevnucují nikomu jinému.

## Plochy feedů

Klient nabízí feedy Domů, Přátelé, Objevovat a Odběry a také Uložené příspěvky.
Výchozí skládání feedu používá vstupy ovlivněné důvěrou, **signály aktivity (traction)**
a místní stav čtení nebo zobrazení. Přečtené příspěvky se mohou znovu objevit.

Pořadí feedu je prezentace pro konkrétního čtenáře, ne míra faktické správnosti.
Výzkumné vyhodnocení rovněž zaznamenává případy, kdy ochranné filtry feedu potlačily
opravy spolu s tvrzeními, která měly omezit.

## Diskuse a uložená práce

- Komentáře používají **události NIP-22 kind-1111** pro odpovědi na příspěvky a další komentáře.
- Vlákno lze sledovat pomocí odběru.
- Uložené příspěvky jsou dostupné jako samostatná čtecí plocha.
- Citace umožňují autorovi přidat k jinému příspěvku vlastní komentář.

Běžné odpovědi NIP-10 kind-1 z jiných klientů nejsou rekonstruovány do stejného modelu
vlákna Hyfae. Viz [interoperabilita](../interoperability/).

## Hledání začíná lokálně

SQLite FTS5 prohledává **uložené** příspěvky, osoby a štítky v aktuálním zařízení.
Nejde o úplný rejstřík všech Nostr událostí. Prázdný výsledek může znamenat, že událost
nebyla načtena, nikoli že nebyla nikdy publikována.

Počty v profilech a aktivitách rovněž popisují místně uložené důkazy, ne celosíťový
soupis. Mapa sítě umožňuje zkoumat a filtrovat místní sociální graf, důvěru, štítky a relé.

## Kalendářní události a RSVP

Aktuální model používá časově vázané kalendářní události a odpovědi RSVP podle **NIP-52**.
Podrobnosti události používají běžné diskusní vlákno NIP-22. Osobní Agenda obsahuje
události vytvořené čtenářem nebo označené jako zúčastním se / možná se zúčastním.

Štítky míst jsou objevovací konvence, ne ověřená geografie. Geohash se přidává pouze
po explicitní volbě GPS nebo OpenStreetMap, ve výchozím nastavení s přibližnou přesností
oblasti. Místní upozornění na blízkost reagují na nově přijaté odpovídající události,
když engine běží; nejde o vzdálená push oznámení ani tvrzení o celkové účasti.
