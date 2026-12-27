# Vilmos X Web — Roadmap

## 0. Alapozás
- [x] Új, elkülönített projektstruktúra
- [x] TanStack Start / React / TypeScript alap
- [x] Minimalist Synthesizer design tokenek
- [x] Supabase adatmodell és RLS kiinduló migráció
- [x] Szerveroldali AI-provider absztrakció
- [ ] Telepítés és build ellenőrzése a célkörnyezetben

## 1. Audit és kompatibilitás
- [ ] A régi Vilmos X teljes forrásának fájlszintű auditja
- [ ] Megőrzendő funkciók és adatmezők leképezése
- [ ] Beszélgetés-előzmények import/kompatibilitási terv
- [ ] Auth és storage migrációs terv

## 2. Hitelesítés
- [ ] Email/jelszó regisztráció és belépés
- [ ] Email megerősítés és jelszó-visszaállítás
- [ ] Google OAuth, ha Supabase provider konfigurált
- [ ] Védett route-ok és session refresh

## 3. Chat és AI
- [ ] Beszélgetés CRUD és automatikus cím
- [ ] Groq kulcsrotáció és kontrollált retry
- [ ] Gateway fallback explicit opt-in konfigurációval
- [ ] Streaming válasz és megszakítás
- [ ] Webes kutatás és ellenőrzött források

## 4. Fájlok és multimédia
- [ ] Privát PDF/TXT storage + feldolgozás
- [ ] RAG dokumentum-chunkokkal
- [ ] Kép feltöltés, byte/MIME ellenőrzés, vision
- [ ] Képgenerálás engedélyezett ingyenes providerrel
- [ ] Web Speech API STT/TTS

## 5. Fiók és monetizáció
- [ ] Profil, nyelv, téma, memória
- [ ] Napi keret és token wallet
- [ ] Stripe Checkout + aláírás-ellenőrzött webhook
- [ ] Idempotens tranzakciójóváírás
- [ ] Streak és badge, ha a régi termékben létezett

## 6. Minőség
- [ ] Unit tesztek
- [ ] Auth/chat/file/payment E2E
- [ ] RLS cross-user izolációs tesztek
- [ ] Mobil/desktop vizuális teszt
- [ ] Build, lint, typecheck és hálózati hibák ellenőrzése
