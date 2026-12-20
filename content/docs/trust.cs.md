---
title: "Hodnocení a důvěra podle štítků"
description: "Proč Hyfae odděluje Kvalitu od Souhlasu a jak důkazy specifické pro čtenáře utvářejí feedy bez globálního reputačního skóre."
weight: 30
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/docs/architecture.md#trust-feed-and-moderation"
sourceLabel: "docs/architecture.md — Důvěra, feed a moderace"
---

Ústředním experimentem Hyfae je **síť důvěry (Web of Trust) vázaná na témata**. Zkoumá,
zda místní důkazy důvěry mohou čtenáři pomoci řadit a moderovat feed bez celoplošné
reputační služby. Jde o výzkumnou hypotézu, ne důkaz, že model zlepšuje úsudek lidí.

## Dvě nezávislé osy hodnocení

Hodnocení zaznamenává dva oddělené úsudky o příspěvku:

| Osa | Otázka | Jak ji Hyfae používá |
|---|---|---|
| **Souhlas** | Souhlasím s tímto tvrzením nebo postojem? | Zobrazuje skutečný vyjádřený postoj. Nešíří se ani se neslučuje do vytvořeného osobního stanoviska. |
| **Kvalita** | Je obsah dobře zpracovaný bez ohledu na to, zda s ním souhlasím? | Vytváří pozitivní nebo negativní důkazy o autorovi v daném tématu. |

Díky tomuto oddělení může někdo označit pečlivý argument jako kvalitní, přestože s ním
nesouhlasí. Ani jedna osa neurčuje objektivní pravdu.

## Důvěra je vázaná na téma a čtenáře

Důkazy důvěry patří **osobě v kontextu štítku** a jsou posuzovány z grafu konkrétního
čtenáře. Silné důkazy o něčích příspěvcích o kvašení automaticky nečiní z této osoby
důvěryhodný zdroj o medicíně.

Různí čtenáři mohou mít různé důkazy, a proto ze stejných veřejných událostí vidět
odlišné řazení nebo výsledky moderace.

## Důkazy zahrnují nejistotu

Engine reprezentuje počty pozitivních a negativních důkazů s nejistotou, časovým úbytkem
a omezeným tlumeným šířením. Rozlišuje tak „existují negativní důkazy“ od „zatím není
dostatek důkazů“. Odvozené názory jsou místní pohledy na tyto důkazy, ne globální
reputační skóre.

**Sdílení důkazů důvěry** má podobu veřejných podepsaných událostí s buňkami důkazů
Kvality. Dílčí části publikují změny; ověřené úplné obnovení může rovněž odvolat chybějící
buňky. Protože jsou tyto události veřejné, mohou odhalovat sociální úsudky a spojení.

## Co ovlivňuje feed

Skládání feedu kombinuje vstupy ovlivněné důvěrou se signály aktivity a místním stavem
čtení nebo zobrazení. Aktivita je důkaz pro řazení odvozený ze zapojení — ne globální
skóre pravdy. Přečtené příspěvky se mohou znovu objevit a doplňování může přidat dříve
chybějící události.

Důvěra může také ovlivnit, zda se aktuálnímu čtenáři zobrazí nebo použije označení
moderace. Viz [Moderace místní pro čtenáře](../moderation/).

## Co důvěra neznamená

- Žádné globální skóre „Alice je důvěryhodná na 92 %“.
- Žádnou záruku, že obsah s vysokou důvěrou je pravdivý.
- Žádný vytvořený Souhlas odvozený z toho, co věří ostatní.
- Žádnou pravomoc mazat obsah v celé síti.
- Žádnou prokázanou ochranu proti každé trvalé manipulační kampani.

Vyhodnocení diplomové práce uvádí jak výsledky specifické pro čtenáře, tak selhání.
Zejména potlačení trvalé kampaně zůstalo nedokončené a některé ochranné filtry feedu
také snížily viditelnost protirétoriky. Než model označíte za řešení dezinformací,
přečtěte si kanonického
[průvodce vyhodnocením](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/evaluation.md).
