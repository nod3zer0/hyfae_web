---
title: "Začínáme"
description: "Otevřete místní demo, vytvořte nebo obnovte Nostr identitu a napište první příspěvek se štítkem."
weight: 10
source: "https://github.com/nod3zer0/hyfae_v2/blob/main/docs/using.md"
sourceLabel: "docs/using.md"
---

Hyfae je experimentální Nostr klient. Nejbezpečnější způsob, jak si jej prohlédnout,
je deterministické místní demo; běžný účet se připojuje k nastaveným Nostr relé.

## Vyzkoušet demo

1. [Otevřete webového klienta](https://nod3zer0.github.io/hyfae_v2/).
2. Na obrazovce výběru účtu zvolte **Vyzkoušet demo**.
3. Procházejte ukázkové štítky, příspěvky, hodnocení, stavy moderace, média a oznámení.

Demo používá samostatný deterministický účet a simulovanou síť v paměti. Startovací
relé jsou vypnutá. Obnovení nebo smazání pozice demo účtu neovlivní jiný účet.

**Co demo prokazuje:** chování skutečného místního enginu můžete zkoumat bez klíčů
nebo veřejné infrastruktury. **Co neprokazuje:** živé doručování mezi zařízeními ani
dostupnost libovolného externího relé.

## Použít běžný účet

Na obrazovce výběru účtu vyberte jeden z podporovaných způsobů:

- **Vytvořit účet** a nastavit místní heslo.
- Obnovit **obnovovací frázi NIP-06**.
- Importovat **šifrovanou zálohu klíče NIP-49**.
- V prohlížeči použít kompatibilní **rozšíření pro podepisování NIP-07**.

Obnovovací frázi si zapište a uchovejte v soukromí. Není tu žádný poskytovatel,
který by vám identitu mohl resetovat. Obnovení klíče neobnoví všechny místní obsahy;
konkrétně historie odeslaných soukromých zpráv aktuálně závisí na místní databázi
odesílatele.

Hyfae podporuje více místních pozic účtů. Smazání pozice po potvrzení odstraní její
místní zapečetěný klíč, databázi, média v mezipaměti a uložené přihlášení. Neodvolá
již publikované události ani nesmaže klíč uložený v rozšíření prohlížeče.

## Sledovat téma a publikovat

1. Na plochách štítků procházejte nebo odebírejte témata.
2. Napište příspěvek a přidejte **alespoň jeden štítek**.
3. Publikujte jej přes nastavená relé.
4. Otevřete příspěvek a přečtěte si vlákno komentářů NIP-22 nebo přidejte dvouosé hodnocení.

Štítky jsou globální, ploché tematické komunity bez vlastníka — ne moderovaná
fóra s vlastníkem. **Odběr** se týká obsahu, například štítku nebo vlákna;
**sledování** se týká osoby.

## Sestavit aktuální zdrojový kód

Mezi předpoklady patří Go, Flutter a nástroje pro jednotlivé platformy. Přesné verze
a nativní závislosti najdete v kanonickém
[průvodci sestavením](https://github.com/nod3zer0/hyfae_v2/blob/main/docs/building.md).

### Vývojové sestavení pro prohlížeč

```sh
make -C backend wasm
cd frontend
flutter pub get
flutter run -d chrome
```

### Vývojové sestavení pro Linux

```sh
make -C backend all
cd frontend
flutter pub get
flutter run -d linux
```

Prohlížeč kompiluje Go engine do WebAssembly. Linux propojuje stejný engine přes
nativní C ABI. Mezi rozhraním a enginem neběží žádný místní HTTP server.

## Které sestavení používám?

Otevřete **Nastavení → O aplikaci** a pod verzí najděte označení sestavení. Do hlášení
chyb uveďte toto označení a platformu. `dev` označuje sestavení pro vývoj bez razítka.
