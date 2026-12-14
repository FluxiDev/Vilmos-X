# VILMOS X — chat

A főoldal (`/`) a VILMOS X weboldal, ez nem változott. A beszélgető felület (`/app`) ugyanaz a felület maradt; csak a kereső cserélődött.

## Kereső

A válaszokat a `fluxi-weboldal` repó `vilmosgpt/response-quality.js` keresője adja (`search.js`):

- Sima keresés: magyar Wikipédia, angol Wikipédia és DuckDuckGo a Jina olvasón keresztül.
- Kutatás mód: ugyanaz, plusz 20+ megbízható forrás, több találat összefésülve.
- Üdvözlés, matek, megjegyzett tények és a rövid helyi definíciók ugyanúgy előbb futnak, mint a VilmosGPT-ben.

Nincs helyi nyelvi modell és nincs AI API-kulcs. A keresés a böngészőből indul.

## Fájlok

- `index.html`: a meglévő VILMOS X chatfelület.
- `search.js`: a VilmosGPT webes keresője.
- `ai-core.js`: a korábbi helyi WebLLM motor. A chat már nem használja.

## Előzmények

A beszélgetések a `vilmosx-chat-history-v1` localStorage-kulcs alatt maradnak. A megjegyzett tények a `vilmosx-search-memory-v1` kulcs alatt vannak.
