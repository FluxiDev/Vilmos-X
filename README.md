# Vilmos X Web

Új, önálló Vilmos X alkalmazás-repozitórium. A régi `Vilmos-X` és különösen a `vilmosgpt` repository tartalmát ez a projekt nem módosítja.

## Állapot

Ez egy fejlesztési alap (foundation), nem kész, éles SaaS-átadás. Tartalmazza a TanStack Start + React + TypeScript alkalmazásvázat, a Minimalist Synthesizer design alapjait, a Supabase adatmodell/RLS kezdő migrációját, szerveroldali AI-provider réteget, valamint teszt- és dokumentációs alapokat. Éles használat előtt a Supabase, Groq, Stripe és Lovable AI Gateway konfigurációját, a provider-szerződéseket, a migrációkat és az E2E folyamatokat élő környezetben ellenőrizni kell.

## Követelmények

- Node.js 20.19+ vagy 22.12+
- npm 10+
- Supabase projekt (Auth + PostgreSQL + Storage)
- Opcionális: Groq API-kulcs(ok), Lovable AI Gateway, Stripe

## Indítás

```bash
cp .env.example .env
npm install
npm run dev
```

Nyisd meg a Vite által kiírt helyi címet.

## Ellenőrzések

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

A jelenlegi scaffold csomagverziói és TanStack Start API-i az első `npm install` / build során ellenőrizendők. A környezetfüggő funkciókhoz valódi Supabase- és provider-konfiguráció kell.

## Környezeti változók

Lásd `.env.example`. Titkos kulcsot soha ne tegyél `VITE_` prefixű változóba. A `VITE_` változók a böngészőbe kerülnek.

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
