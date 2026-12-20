---
title: "Dokumentace"
description: "Uživatelské postupy, koncepty důvěry a moderace, architektura, kompatibilita protokolů a jasně vymezená omezení aktuálního prototypu Hyfae."
showTableOfContents: false
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/docs/README.md"
sourceLabel: "docs/README.md"
---

Tato wiki popisuje **aktuální implementaci**. Starší materiály o kolaborativní wiki,
postupném ověřování faktů, Yggdrasilu, libp2p a duální identitě Nostr/Yggdrasil
pojednávají o vyřazených návrzích, nikoli o aplikaci, kterou dnes můžete otevřít.

## Začněte zde

1. **[Vyzkoušejte demo](getting-started/)** — prohlédněte si místní ukázková data bez klíčů nebo veřejných relé.
2. **[Seznamte se s běžnými postupy](getting-started/)** — vytvořte nebo obnovte identitu, sledujte štítky, publikujte, komentujte a hodnoťte.
3. **[Pochopte Kvalitu, Souhlas a důvěru podle štítků](trust/)** — model, na kterém je založeno řazení feedu.
4. **[Přečtěte si omezení](limitations/)** — hranice soukromí, zasílání zpráv, interoperability a ověření.

## Mapa dokumentace

| Průvodce | Na co odpovídá |
|---|---|
| [Začínáme](getting-started/) | Demo, identita, první příspěvek a vývojová sestavení |
| [Feedy, štítky a hledání](discovery/) | Tematické komunity, plochy feedů, místní objevování a události |
| [Hodnocení a důvěra podle štítků](trust/) | Význam obou os a způsob reprezentace důkazů |
| [Moderace místní pro čtenáře](moderation/) | Označení, hlasy, kurátorované seznamy, ztlumení, blokování a skrytý obsah |
| [Architektura](architecture/) | Flutter, Go, SQLite, relé, nativní FFI a WebAssembly v prohlížeči |
| [Relé, doplňování a média](resilience/) | Obnovování událostí a třístupňové načítání médií |
| [Identita a místní data](identity/) | Obnovovací fráze, šifrované zálohy, pozice účtů a hranice ochrany úložiště |
| [Interoperabilita Nostr](interoperability/) | Které protokoly se používají a kde kompatibilita končí |
| [Omezení](limitations/) | Co je nedokončené, neověřené nebo záměrně mimo rozsah |

## Podrobná zdrojová dokumentace

Repozitář implementace obsahuje úplné reference a jejich historii změn:

- [Rejstřík dokumentace](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/README.md) — aktuální, generovaný, protokolový a historický materiál.
- [Uživatelská příručka](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/using.md) — postupy podle obrazovek a jejich omezení.
- [Architektura](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/architecture.md) — skutečné moduly a tok dat.
- [Návrhy vlastních protokolů](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/nips/README.md) — aktivní druhy událostí, formáty přenosu a použité NIP.
- [Architektonická rozhodnutí](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/adr/README.md) — aktuální rozhodnutí včetně dodatků a vyřazení.
- [Sestavení](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/building.md) a [testování](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/testing.md) — reprodukovatelné vývojové a ověřovací příkazy.
- [Vyhodnocení](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/evaluation.md) — důkazy z testů, simulace, negativní výsledky a jejich hranice.
- [Průvodce pro posuzovatele](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/reviewer-guide.md) — zdrojový kód a demo určené k posouzení diplomové práce.

> **Hranice tvrzení:** implementované mechanismy a výsledky simulací neprokazují
> připravenost pro produkční použití, použitelnost pro lidi, objektivní pravdu
> ani úspěšné potlačení dezinformací.
