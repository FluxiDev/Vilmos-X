# Vilmos X Web

Új, önálló Vilmos X alkalmazás-repozitórium. A régi `Vilmos-X` és különösen a `vilmosgpt` repository tartalmát ez a projekt nem módosítja.

## Állapot

A publikus oldal statikus React alkalmazás, GitHub Pages-en fut: [vilmosx.hu](https://vilmosx.hu). A Supabase adatmodell, az RLS-migráció és a szerveroldali AI-provider réteg a repóban megvan, de a belépés és az AI-válasz csak a megfelelő kulcsok bekötése után működik.

## Követelmények

- Node.js 20.19+ vagy 22.12+
- npm 10+
- Supabase projekt (Auth + PostgreSQL + Storage)
- Opcionális: Groq API-kulcs(ok), Lovable AI Gateway, Stripe

## Indítás

A futtatható alkalmazás a `web/` mappában van. A GitHub Pages a repó gyökerében lévő lefordított fájlokat szolgálja ki, ezért publikálás előtt a buildet a gyökérbe kell másolni (`npm run build` megteszi).

```bash
cd web
cp .env.example .env
npm install
npm run dev
```

Nyisd meg a Vite által kiírt helyi címet.

## Ellenőrzések

```bash
cd web
npm run typecheck
npm run test
npm run build
```

## Környezeti változók

Lásd `web/.env.example`. Titkos kulcsot soha ne tegyél `VITE_` prefixű változóba. A `VITE_` változók a böngészőbe kerülnek.

## Biztonsági alapelvek

- Minden privát adat felhasználói tulajdonhoz kötött.
- A Supabase RLS nem opcionális.
- AI és Stripe titkok kizárólag szerveroldalon használhatók.
- A kliens által küldött user ID, token-egyenleg vagy jogosultság nem tekinthető hitelesnek.
- A provider fallback csak explicit konfigurációval használható.
- A fizetési jóváírást kizárólag aláírás-ellenőrzött webhook/RPC végezheti.

## Mappaszerkezet

```text
src/
  components/       UI komponensek
  lib/              kliens- és szerveroldali segédek
  routes/           TanStack Start route-ok
  server/           szerveroldali üzleti logika
  styles/           globális design tokenek
  types/            megosztott típusok
drizzle/            Drizzle séma
supabase/migrations RLS és adatbázis-migrációk
tests/              unit és E2E tesztek
docs/               architektúra, biztonság, roadmap
```
