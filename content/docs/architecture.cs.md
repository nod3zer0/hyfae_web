---
title: "Architektura"
description: "Aktuální rozhraní Flutter, sdílený Go engine, úložiště SQLite pro jednotlivé účty, rovina událostí přes relé a rovina médií přes WebRTC."
weight: 50
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/docs/architecture.md"
sourceLabel: "docs/architecture.md"
---

Hyfae je klientská aplikace se dvěma hlavními vrstvami kódu: rozhraním Flutter a sdíleným
Go enginem. Nevyžaduje aplikační server provozovaný Hyfae.

## Struktura systému

```text
Obrazovky Flutter a poskytovatelé Riverpod
                │ JSON požadavky / asynchronní události
        nativní C FFI nebo worker v prohlížeči
                ▼
Go engine: plánovač + registrované moduly
        │                    │
SQLite pro každý účet     roviny relé / médií
                             │
               Nostr relé · WebRTC uzly · HTTP/Blossom
```

Nativní sestavení propojují Go engine přes C ABI. Sestavení pro prohlížeč jej kompilují
do WebAssembly a používají worker/JavaScriptový most. Rozhraní a engine si vyměňují JSON
zprávy; **neběží mezi nimi žádný HTTP server**.

Důkazy běhu jsou nejpřesvědčivější na Linuxu a v Chromiu. Cesty sestavení nebo adresáře
runnerů pro další platformy neodpovídají ověření běhu.

## Rozhraní Flutter

Strom `frontend/lib/` obsahuje prezentaci a integraci platformy:

- výběr účtu, obnovení, více pozic účtů a první spuštění;
- plochy feedu, komentářů, hodnocení, moderace, profilů, hledání, kalendáře a nastavení;
- konvence požadavků/poskytovatelů enginu a asynchronní zpracování událostí;
- načítání nativního FFI a most workeru v prohlížeči;
- anglickou a českou lokalizaci.

Poskytovatelé používají sdílený kontrakt `EngineHelper`, nikoli přímá volání nízkoúrovňového
transportu enginu.

## Go engine a moduly

Kompoziční kořen otevírá identitu a úložiště, vytváří síťové roviny a registruje moduly.
Operace je typovaný požadavek `(module, operation, payload)` s odpovědí nebo asynchronními
událostmi.

Plánovač upřednostňuje příkazy a interaktivní práci, podporuje slučování stejných požadavků,
nahrazení nejnovějším, rušení a omezené přijímání.

Aktuální oblasti modulů zahrnují identitu, profily, sledování, příspěvky, komentáře,
hodnocení, moderaci, témata, relé, hledání, média, uchovávání, úložiště, soukromé zprávy,
oznámení, kalendář, synchronizaci, kruhy a schránku. Generovaný
[API kontrakt](https://github.com/nod3zer0/hyfae_v2/blob/main/frontend/BACKEND_API.md)
je kanonickým seznamem operací a polí.

## Místní úložiště

Každá pozice účtu má vlastní databázi SQLite s hledáním FTS5. Nativní sestavení používají
ovladač SQLite napsaný v Go; prohlížeč používá cestu SQLite/OPFS. Uložené záznamy zahrnují
obsah, důkazy důvěry, moderaci, uchovávání, stav sítě, média, zprávy a oznámení.

Klíče identity mají samostatnou cestu zapečetěného uložení. **Databáze obsahu není šifrovaná
na úrovni aplikace** a soukromé zprávy v mezipaměti nedědí ochranu heslem klíče.

## Roviny událostí a médií jsou oddělené

**Nostr relé přenášejí veškerý provoz událostí:** příspěvky, komentáře, hodnocení, sdílení
důvěry, moderaci, soukromé zprávy, koordinaci doplňování a signalizaci WebRTC.

**Bajty médií používají jinou posloupnost:** místní ověřené části, WebRTC signalizované relé
a potom záložní HTTP/Blossom. Relé přenášejí objevování a signalizaci relace, ne samotné tělo
média.

Přímý přenos libovolných Nostr událostí přes WebRTC a nativní transport
Yggdrasil/libp2p/Bitswap jsou vyřazené. Zachované názvy jako `p2p_` ve schématu nebo „swarm“
ve WebRTC kódu neznamenají, že staré transporty stále běží.

## Aktuální invarianty zdrojového kódu

1. Žádný HTTP server místního rozhraní.
2. Podepsané události a ověřené bajty obsahu si zachovávají identitu.
3. Každý příspěvek má alespoň jeden štítek.
4. Schopnosti modulů zůstávají za registrem a generovaným API kontraktem.
5. Souhlas se nikdy nevytváří uměle; pod tlumením se šíří pouze důkazy Kvality.
6. Relé přenášejí události; WebRTC přenáší bajty médií.

Diagramy, poznámky ke schématu a odkazy na třídy najdete v kanonickém
[průvodci diagramy](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/diagrams.md).
