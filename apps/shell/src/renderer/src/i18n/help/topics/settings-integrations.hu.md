# Beállítások, nyelv, téma és MCP-integrációk

## A beállítások megnyitása

A kezdőlap bal alsó sarkában lévő beállítások gomb nyitja a beállítások panelt: AI-modell, Általános, Integrációk és Névjegy.

![Beállítások ▸ Általános: nyelv, téma és automatikus mentés](img/settings-general.png)


## Nyelv

- A Beállítások **23 felületi nyelvet** kínálnak: angol, egyszerűsített kínai, japán, koreai, francia, német, spanyol, thai, indonéz, orosz, arab, portugál, olasz, lengyel, cseh, holland, maláj, héber, hindi, hagyományos kínai, vietnámi, török, magyar.
- A váltás azonnal életbe lép, és megmarad; a natív menüsor is az új nyelven épül újra.

## Téma

Világos / sötét / rendszer szerinti. A „rendszer szerinti” az operációs rendszer megjelenését követi, és a szerkesztők villanás nélkül, vele együtt váltanak.

## Általános

- **AI-oldalsáv pozíciója** (bal vagy jobb), **AI-panel szövegmérete** és **Helyesírás-ellenőrzés az AI-csevegésben**.
- **AI-panel megnyitása új dokumentumokban** — kikapcsolva az új dokumentum összecsukott panellel indul, és egy kattintással előhívható.
- Az **Összes dokumentum automatikus mentése** minden szerkesztőben alapértelmezetten bekapcsolja az automatikus mentést; egy-egy ablakban továbbra is kikapcsolhatod.
- **Kizárt mappák** — e mappák fájljai nem kerülnek a legutóbbiakba, a keresésbe és a munkamenet-helyreállításba.
- **Mentési hely** egy **Módosítás** gombbal, valamint az **Alapértelmezett alkalmazás Office-dokumentumokhoz**, amellyel a .docx / .xlsx / .pptx fájlokat a GenOffice-hoz rendelheted.

## Névjegy

- **Verzió**, a projekt GitHub-hivatkozása és egy **Csillag a GitHubon** gomb.
- **Frissítési csatorna**: Stable vagy Beta. A módosítás azonnal életbe lép, és rögtön frissítést is keres; a Beta-telepítést nem állítja vissza Stable-re.

## Alapértelmezett alkalmazástársítások

A Beállításokban a GenOffice beállítható alapértelmezett kezelőként a .docx / .xlsx / .pptx / .pdf és hasonló fájltípusokhoz (ez rendszerszintű beállítás; ha a rendszer kéri, hagyd jóvá).

## Harmadik felek közleményei és frissítések

- Súgó ▸ Harmadik felek közleményei: az alkalmazással szállított nyílt forráskódú összetevők teljes licenclistája.
- Súgó ▸ Frissítések keresése: kézi ellenőrzést indít; ha van újabb verzió, felajánlja a telepítést.

## MCP-integráció (haladó felhasználóknak / AI-klienseknek)

Az **Integrációk** az a panel, amely összeköti a GenOffice-ot egy kódoló ügynökkel, és külön cikk is szól róla: Kódoló ügynök csatlakoztatása. Röviden: válassz egy módot (parancssor vagy MCP), kövesd az adott szakaszt, majd indíts új csevegést, és kérdezz.

![Beállítások ▸ Integrációk: a három lépés, majd a képességek sorai és az MCP-beállítások](img/settings-integrations.png)

A **Helyi HTTP-kiszolgáló** alatt az alkalmazás maga is futtathatja a kiszolgálót — van hozzá egy engedélyezési kapcsoló és egy port —, a **Speciális** rész pedig az állapotellenőrző URL-t és a naplófájlt is megjeleníti. Csak a localhoston figyel.

## Parancssori gyorsreferencia

| Parancs            | Mit csinál                        |
| ------------------ | --------------------------------- |
| `genoffice <file>` | fájl megnyitása                   |
| `genoffice mcp`    | a helyi MCP-kiszolgáló elindítása |
| `genoffice --help` | az összes parancs és kapcsoló     |
