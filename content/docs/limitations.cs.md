---
title: "Omezení"
description: "Hranice správnosti, soukromí, interoperability, ověření platforem a výzkumných důkazů, které je třeba znát před použitím Hyfae."
weight: 90
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/docs/limitations.md"
sourceLabel: "docs/limitations.md"
---

Hyfae je výzkumný prototyp. Tyto hranice by měly být viditelné dříve, než je tester nebo
posuzovatel musí objevit náhodou.

## Rozsah produktu

Kolaborativní wiki/systém postupného ověřování faktů, plochy trhu/bazaru, protokol Friendship
a nativní transport Yggdrasil/libp2p/Bitswap jsou vyřazené. Místní obsahové adresování a přenos
médií WebRTC tyto návrhy neobnovují.

Hyfae neurčuje objektivní pravdu, globální reputaci, produkčně připravenou moderaci ani prokázanou
odolnost proti dezinformacím. Není hotovou náhradou zavedených Nostr klientů.

## Soukromí a bezpečnost

- **Žádný anonymní transport:** relé, WebRTC uživatelé, infrastruktura STUN/TURN a hostitelé
  HTTP/Blossom pozorují různá síťová metadata. Tor a I2P nejsou implementované.
- **Veřejné důkazy:** příspěvky, sledování, hodnocení, sdílení důvěry a mnoho signálů moderace
  jsou veřejné podepsané události.
- **Místní databáze:** klíče identity jsou zapečetěné, ale obsah a těla soukromých zpráv v
  mezipaměti nejsou šifrované na úrovni aplikace. Používejte ochranu zařízení a celého disku.
- **Vzdálená média:** přílohy lze načítat předem. Ověření hashe chrání integritu, ne soukromí
  IP adresy ani celkový přenos dat.
- **Zabezpečení vzdálených požadavků:** zdokumentované mezery u přesměrování a DNS rebindingu
  znamenají, že prototyp by neměl být nasazen jako obsahový proxy odolný proti SSRF.
- **Telemetrie:** žádný zkompilovaný koncový bod znamená žádnou telemetrii. S koncovým bodem je
  sdílení pro studii zapnuté a může obsahovat behaviorální metadata a dynamický diagnostický text.

## Soukromé zprávy

Aktuální soukromé zprávy používají zapečetění NIP-44/59 kolem rumoru specifického pro Hyfae,
nikoli úplné NIP-17. Mezi známá omezení implementace patří:

1. možná duplicitní ID při odeslání stejných zpráv během jedné sekundy;
2. opakovaná těla zpráv, která mohou potlačit pozdější oznámení;
3. žádný trvalý stav čeká/publikováno/selhalo ani trvalé opakování publikace;
4. žádná kopie odesílatele na relé pro obnovení odeslané historie na jiném zařízení;
5. nešifrovaná těla zpráv v místní mezipaměti SQLite.

Nepovažujte chat za hotový, obnovitelný a interoperabilní nástroj pro soukromou komunikaci.

## Ověření platforem a sítě

- **Nejpřesvědčivější zdokumentované důkazy běhu:** Linux desktop a skutečné Chromium s
  deterministickou místní infrastrukturou.
- **Android:** cesty enginu/médií byly ověřovány, ale závěrečná kontrola neprověřila běh celé
  aplikace ani nevytvořila stabilní podepsaný APK s možností aktualizací.
- **iOS/macOS:** existují soubory runnerů bez odpovídajících zdokumentovaných důkazů běhu.
- **Windows:** cesta sestavení není zdokumentované ověření běhu ve Windows.
- **Pokrytí prohlížečů:** testování Chromia není matice kompatibility napříč prohlížeči.
- **Pokrytí sítě:** hermetická a loopback relé neprokazují aktuální dostupnost veřejných relé,
  jejich správné chování ani produkční škálování.

## Výzkumné důkazy

Simulované persony a formulemi počítané přesvědčení nejsou účastníci z řad lidí. Jednotlivé běhy
a omezená replikace nepodporují statistické zobecnění. Adaptivní protivníci, chování v rozlehlých
sítích a moderace skutečných komunit zůstávají otevřené.

Vyhodnocení zaznamenává negativní i pozitivní výsledky: potlačení trvalé kampaně nebylo splněno
a některé ochranné filtry feedu potlačily opravy a protirétoriku. Izolovaná měření výkonu jsou
pozorování, ne záruky úrovně služby.

## Obnovení a dostupnost

Uchovejte obnovovací frázi nebo šifrovanou zálohu klíče. Žádný poskytovatel nemůže resetovat
vaši identitu. Obnovení klíče neobnoví každý místní záznam nebo odeslanou soukromou zprávu.

Obsah, který drží pouze nedostupní uživatelé nebo relé, může zůstat nedostupný. Doplňování a záložní
načítání médií zlepšují cesty dostupné klientovi; ani jedno nezaručuje globální vyhledání nebo
trvalé úložiště.

Přesné odkazy na zdroje a aktualizace najdete v kanonickém
[dokumentu omezení](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/limitations.md)
a [průvodci vyhodnocením](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/evaluation.md).
