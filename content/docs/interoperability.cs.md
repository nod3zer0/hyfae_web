---
title: "Interoperabilita Nostr"
description: "Které Nostr protokoly Hyfae používá, které chování je specifické pro Hyfae a kde může jiný klient zobrazit odlišný výsledek."
weight: 80
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/docs/limitations.md#nostr-interoperability-is-partial"
sourceLabel: "docs/limitations.md — Částečná interoperabilita Nostr"
---

Použití Nostr klíčů a relé automaticky nezajišťuje úplnou kompatibilitu dvou klientů.
Každý klient musí rozumět stejným druhům událostí a sémantice vláken, zpráv a moderace.

## Použité protokoly a formáty událostí

| Oblast | Aktuální chování |
|---|---|
| Identita | Obnovovací fráze NIP-06, šifrovaná záloha klíče NIP-49 a podepisování NIP-07 v prohlížeči |
| Příspěvky | Podepsané mikroblogové poznámky kind-1 s alespoň jedním tematickým štítkem Hyfae |
| Komentáře | Vlákna komentářů NIP-22 kind-1111 |
| Sledování | Veřejné seznamy sledování NIP-02 kind-3 |
| Kalendář | Časově vázané události a RSVP podle NIP-52 |
| Transport událostí | Běžná Nostr relé, objevování/koordinace a doplňování přes relé |
| Záložní načítání médií | HTTP/Blossom; cesta mezi uživateli používá WebRTC signalizované relé |
| Šifrování soukromých zpráv | Zapečetění NIP-44/59 kolem rumoru specifického pro Hyfae, ne úplné NIP-17 |

Hyfae také používá vlastní návrhy protokolů pro důvěru, doplňování, signalizaci WebRTC,
koordinaci více zařízení, kruhy a kurátorovanou moderaci.
[Rejstřík vlastních protokolů](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/nips/README.md)
odděluje aktivní druhy od vyřazených přiřazení.

## Kompatibilita vláken je částečná

Komentáře Hyfae používají NIP-22. **Nerekonstruuje** běžné odpovědi NIP-10 kind-1 z jiných
klientů do stejného modelu vlákna `ReplyTo`. Stejná konverzace proto může v různých klientech
vypadat odlišně.

Jde o omezení kompatibility, ne tvrzení, že Hyfae sjednocuje každé Nostr vlákno.

## Soukromé zprávy jsou specifické pro Hyfae

Aktuální soukromé zprávy nejsou úplné NIP-17: chybí jim štítky místností NIP-17, záznamy
objevování DM relé kind-10050 a samostatné gift wrap pro odesílatele. Historie odeslaných
zpráv závisí na místní databázi odesílatele, nikoli na rekonstrukci z relé.

Implementace má také zdokumentovaná omezení duplicitních ID, potlačení oznámení a chybějícího
stavu doručení/opakování. Považujte chat za nedokončenou plochu prototypu, ne za vyzrálou
interoperabilní službu pro soukromé zprávy.

## Moderace a důvěra nejsou univerzální skóre

Jiní klienti mohou implementovat označení ve stylu NIP-32, ztlumení, hlášení, bodování sociálního
grafu nebo vlastní feedy bez sdílení přesného modelu subjektivní důvěry Hyfae podle štítků.
Nelze předpokládat, že označení nebo skóre v jednom klientovi znamená totéž v jiném.

Výsledky důvěry a moderace Hyfae jsou místní pro čtenáře. Nejde o globální verdikty, které
reprodukuje každý Nostr klient.

## Vyřazená tvrzení o interoperabilitě

Aktuální aplikace neobsahuje starý nativní transport Yggdrasil/libp2p/Bitswap, kolaborativní
wiki/systém postupného ověřování faktů, delegaci podepisování více zařízení NIP-46 ani trh
zdrojů založený na platbách/zapech.

Pro implementační kompatibilní práci používejte zdrojového
[průvodce omezeními](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/limitations.md)
a aktivní návrhy protokolů, nikoli historické návrhové dokumenty.
