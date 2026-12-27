# Agent instructions — Vilmos X Web

- Ne módosítsd a `vilmosgpt` repositoryt. Ez a projekt önálló repository.
- Minden módosítás előtt vizsgáld meg az érintett route-ot, komponenst, szerverfüggvényt és migrációt.
- Ne törölj meglévő funkciót indoklás és kompatibilitási terv nélkül.
- Soha ne commitolj vagy pusholj külön felhasználói kérés nélkül.
- Soha ne írj API-kulcsot, jelszót, service-role kulcsot vagy Stripe secretet kliensoldali kódba.
- Privát adatokhoz szerveroldali auth és RLS szükséges.
- A `user_id` mezőt hitelesített szerver sessionből vedd, ne request bodyból.
- Minden külső API-válasz hibáját és részleges sikerét kezeld.
- Ne állítsd, hogy egy funkció tesztelt, ha a tesztet ténylegesen nem futtattad.
- Új függőséget csak konkrét indokkal adj hozzá.
- Tartsd meg a `Minimalist Synthesizer` vizuális rendszert: fehér háttér, #E8E8EC vonalak, #111112 szöveg, #2563EB akcentus.
- Minden interaktív elemnek legyen valós művelete, loading/disabled és hibaállapota.
- 320 px szélességtől ellenőrizd a layoutot és a billentyűzetes használatot.
