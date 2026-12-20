---
title: "Co Hyfae je — a co není"
date: 2026-12-20
tags: ["architecture", "project-status"]
summary: "Stručná zpráva o stavu vycházející z aktuální implementace a jejích zdokumentovaných omezení."
---

Hyfae je nyní experimentální **Nostr klient s důvěrou vázanou na témata a moderací
místní pro čtenáře**. Dřívější nativní síť událostí Yggdrasil/libp2p, duální model
identity a kolaborativní wiki/plochy ověřování faktů jsou vyřazené.

## Implementováno v aktuálním prototypu

- feedy se štítky a vlákna komentářů NIP-22;
- oddělené hodnocení Kvality a Souhlasu;
- důkazy důvěry podle štítků s nejistotou, úbytkem a omezeným šířením;
- označení a hlasy ovlivněné důvěrou, místní ztlumení/blokování a kontrola moderace;
- konvergence relé a dvoufázové doplňování chybějících událostí;
- místní ověřená média, WebRTC signalizované relé a potom záložní HTTP/Blossom;
- místní hledání FTS5, kalendářní události/RSVP, oznámení a více pozic účtů.

Flutter prezentuje rozhraní. Sdílený Go engine běží přes nativní C FFI nebo WebAssembly
v prohlížeči s úložištěm SQLite pro každý účet. Relé přenášejí události; WebRTC pouze
bajty médií.

## Co zůstává neprokázané nebo nedokončené

Hyfae není připravené pro produkční použití ani anonymní. Interoperabilita vláken NIP-10
a zpráv NIP-17 je částečná, soukromé zprávy mají zdokumentovaná omezení správnosti a místní
databáze obsahu není šifrovaná na úrovni aplikace. Nejpřesvědčivější zdokumentované důkazy
běhu jsou z Linuxu a Chromia.

Simulace diplomové práce prokazují chování specifické pro čtenáře v testovaných konfiguracích,
ne společenské výsledky u lidí. Potlačení trvalé kampaně zůstalo nedokončené a některé
ochranné filtry feedu také potlačily protirétoriku.

Začněte **[dokumentační wiki](/cs/docs/)**, přečtěte si explicitní
**[omezení](/cs/docs/limitations/)** nebo zkontrolujte
**[zdrojový kód a vyhodnocení](https://github.com/nod3zer0/hyfae_v2)**.
