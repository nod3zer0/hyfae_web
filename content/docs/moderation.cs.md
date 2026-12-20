---
title: "Moderace místní pro čtenáře"
description: "Označení, hlasy, kurátorované seznamy, ztlumení a blokování a důvod, proč moderace Hyfae nevytváří celosíťový verdikt."
weight: 40
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/CONTEXT.md#moderation"
sourceLabel: "CONTEXT.md — Moderace"
---

Hyfae nemá roli moderátora jmenovaného platformou. Uživatelé publikují podepsané důkazy
moderace; klient každého čtenáře rozhoduje, které místní účinky tyto důkazy podpoří.
Provozovatel relaye stále může rozhodovat, co jeho vlastní relay ukládá nebo poskytuje.

## Označení a hlasy jsou návrhy

**Označení** je podepsaný návrh týkající se obsahu, osoby, média nebo jiného podporovaného
objektu. **Hlas** označení podporuje nebo se od něj odlišuje. Jde o signály moderace,
nikoli o totéž jako hodnocení Kvality nebo Souhlasu příspěvku.

Průchod důvěrou a nastavení čtenáře určují, zda se označení zobrazí jako informace,
vyvolá akci, rozostří nebo skryje obsah či má jiný místní účinek. Označení cíl pro všechny
nesmaže.

**Definice označení** s otevřenou slovní zásobou mohou popsat význam, platné cíle,
pokyny pro důkazy a doporučený typovaný účinek. Doporučení jsou data, ne spustitelný
kód. Skutečný účinek určují přepsání čtenářem a místní součet důvěry.

## Ztlumení a blokování se liší

| Ovládání | Místní chování |
|---|---|
| **Ztlumit / skrýt** | Vyloučí odpovídající záznamy z místního čtení bez destruktivního mazání vlastního silnějšímu blokování. |
| **Blokovat** | Silnější verdikt: podle rozsahu odmítá budoucí příjem a může vymazat odpovídající záznamy aktuálně uložené v daném zařízení. |

Tato ovládání ovlivňují aktuální zařízení a pohled účtu. Nevydávají globální příkaz
k odstranění. Deník skrytého obsahu zaznamenává účinky moderace použité na místních plochách.

## Kurátorované seznamy moderace

Kurátoři mohou publikovat podepsané, verzované redakční pohledy odkazující na existující
hlášení osob. Návrhy, reakce, rozhodnutí a forky koordinují kurátorování bez kopírování
podkladových důkazů hlášení.

Odběry a výjimky cílů zůstávají místní pro čtenáře. Žádný seznam nemá celosíťovou
pravomoc a zamítnutý návrh nesmaže původní hlášení.

## Zkontrolujte místní účinek

Hyfae zpřístupňuje seznamy označovatelů, historii skrytého obsahu, rozpady důvěry a kontext
sítě, aby čtenář mohl zkoumat, proč se něco změnilo. Kontext sítě shrnuje místně uložená
sledování, ručení za osoby, potvrzení, hlášení, nesouhlasy a doporučení seznamů. Nejde o
globální reputační skóre ani úplnou historii účtu.

## Známá společenská omezení

Důkazy ze simulací nejsou studií s lidmi. Skriptované a jazykovým modelem řízené persony
nemohou určit, jak budou skutečné komunity označovat, nesouhlasit nebo reagovat na moderaci.
Záplavy oznámení, nedokončené potlačení kampaní a snížená viditelnost protirétoriky zůstávají
zdokumentovanými problémy.

Viz [Omezení](../limitations/) a zdrojové
[vyhodnocení](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/evaluation.md).
