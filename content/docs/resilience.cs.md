---
title: "Relé, doplňování a média"
description: "Jak Hyfae objevuje relé, obnovuje chybějící podepsané události a načítá ověřená média přes místní, uživatelské a HTTP cesty."
weight: 60
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/docs/architecture.md#event-network"
sourceLabel: "docs/architecture.md — Síť událostí a rovina médií"
---

Hyfae je založené na relé, ne na čistě uživatelské síti pro přenos událostí. Relé přenášejí
každou podepsanou událost; přímá spojení mezi uživateli se používají pro bajty médií.

## Konvergence relé

Síťová rovina udržuje informace o stavu a pokrytí relé a podle sociálních a tematických
důkazů směřuje k užitečným sadám relé. Ručně **připnuté relé** zůstává v cílové sadě.
Jde o průběžný výběr, ne jednorázovou volbu seznamu relé.

Výběr relé zvyšuje flexibilitu, ale nezaručuje, že libovolné veřejné relé bude dostupné,
bude se chovat správně nebo bude ochotné danou událost uložit.

## Dvoufázové doplňování událostí

Zpětné doplňování chybějících událostí načítá události, které v místním úložišti chybí:

1. **Objevování:** publikujte omezený požadavek na požadované ID událostí, historii autora,
   odpovědi nebo výsledky hledání. Uživatelé odpoví identifikátory, které drží.
2. **Načtení:** vyžádejte si původní podepsané události, které stále potřebujete. Poskytující
   uživatelé je znovu publikují prostřednictvím splnění přes relé.

Odpovědi jsou vázané na původ v relé, který pozoroval odpovídající uzel, ne na cíl zadaný žadatelem.
Otevřený požadavek je důkaz probíhajícího pokusu o obnovení, ne důkaz, že bude obsah nalezen.

Přímý přenos událostí přes WebRTC je vyřazený. Podrobnosti o přenosovém formátu najdete
v aktuálním
[protokolu požadavků na obsah](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/nips/content-requests.md).

## Posloupnost načítání médií

Přílohy jsou odkazované událostmi, ale jejich bajty se přenášejí odděleně:

1. **Místní úložiště:** použijte již uložené obsahově adresované části.
2. **WebRTC:** objevte uživatele pomocí zpráv signalizovaných relé a načtěte bajty médií.
3. **HTTP/Blossom:** pokud načtení mezi uživateli nestačí, použijte nastaveného mediálního
   hosta. Zrcadlo může rovněž přijímat nahrávání.

Přijaté bajty musí před přijetím odpovídat očekávanému hashi. Tím se chrání integrita obsahu;
načítání se tím nestává anonymním.

## Hranice soukromí a přenosu dat

Relé, WebRTC uživatelé, infrastruktura STUN/TURN a servery HTTP/Blossom mohou pozorovat různé
podmnožiny IP adres, časování, identifikátorů a požadovaného obsahu. Výchozí veřejná konfigurace
TURN a Blossom zahrnuje služby třetích stran.

Příchozí přílohy mohou spustit načítání na pozadí ještě před jejich otevřením. Omezení jednoho
načtení a mezipaměti nepředstavují celkový rozpočet síťového přenosu. Nastavení zrcadla na
`off` vypne nahrávání/záložní načítání zrcadla, ale neodstraní odhalení metadat relé nebo WebRTC.

Vzdálené načítání má také zdokumentované mezery v zabezpečení proti přesměrování a DNS rebindingu.
Nenasazujte tento prototyp jako vzdálený obsahový proxy odolný proti SSRF. Viz
[Omezení](../limitations/).

## Úložiště a uchovávání

Nastavení zpřístupňuje fyzické úložiště, rozsahy uchovávání, čištění mezipaměti, rozpočty médií
a ovládání transportu. Cizí obsah a znovu vytvořitelné artefakty lze považovat za znovu
získatelnou mezipaměť; opětovné objevení není zaručené.

Logické smazání nemusí soubory SQLite okamžitě zmenšit. Počty objektů, znovu použitelné stránky
a fyzická kompaktace jsou oddělené záležitosti.
