# VILMOS X — helyi AI és webes kereső

A VILMOS X beszélgetőmodellje közvetlenül a felhasználó böngészőjében fut a WebLLM segítségével. A modell letöltése után a generálás helyben, a készülék WebGPU-kompatibilis grafikus hardverén történik.

**Nincs Groq, OpenAI vagy más külső AI-inferencia API. Nincs szükség AI API-kulcsra.**

A Cloudflare Worker kizárólag webes keresőproxy: a DuckDuckGo nyilvános HTML keresőoldalát használja, és legfeljebb hat találatot ad vissza; a legjobb három nyilvános találati oldalt rövid szövegrészletért meg is nyitja. Nem generál szöveget, nem hív AI-modellt, és nem tárol AI-kulcsot.

## Működés

1. A böngésző betölti a WebLLM futtatókörnyezetet.
2. Első használatkor letölti a Qwen2.5 1.5B Instruct kvantált modellt; ha a készülék nem tudja betölteni, automatikusan megpróbálja a kisebb 0.5B modellt. A WebLLM a támogatott böngészőkben helyben gyorsítótárazza a modellfájlokat.
3. A kérdésre adott választ a böngészőben futó modell generálja.
4. Aktuális vagy kutatást igénylő kérdéseknél a böngésző a saját kereső Workerhez fordul.
5. A keresési találatok címeit, kivonatait, URL-jeit és legfeljebb három oldal rövid szövegrészletét a helyi modell kapja meg kontextusként, és természetes választ készít belőlük.

## Eszköz- és böngészőkövetelmények

- WebGPU-t támogató, naprakész böngésző szükséges.
- Az első modellletöltés több száz MB-tól akár 1 GB fölötti adatforgalomig terjedhet a választott modelltől függően.
- A válasz sebessége a készülék GPU-jától és memóriájától függ.
- A régebbi vagy WebGPU nélküli telefonok nem tudják futtatni ezt a módot. Nincs felhős AI-fallback, mert az megsértené a helyi futtatás követelményét.
- A kereséshez internetkapcsolat kell; az alapvető szöveggenerálás a modell letöltése után helyben történik.

## Worker telepítése

A vilmosx.hu DNS-zónának Cloudflare alatt kell lennie az api.vilmosx.hu Worker útvonalhoz.

1. Wrangler telepítése és bejelentkezés:

    npm install --global wrangler
    wrangler login

2. Worker telepítése:

    wrangler deploy --config workers/groq-api/wrangler.toml

3. Ellenőrzés:

    curl https://api.vilmosx.hu/health
    curl --get --data-urlencode "q=WebGPU böngésző AI" https://api.vilmosx.hu/search

A /health végpont mode: search-only és aiApi: false értéket ad vissza. A /search?q=... legfeljebb hat keresési találatot ad vissza, és legfeljebb három nyilvános oldalt olvas be rövid szövegrészletért.

## Biztonság és adatkezelés

- A beszélgetés és a modellgenerálás a böngészőben marad.
- A webes keresésnél a keresőkifejezés a saját Workerhez, onnan a DuckDuckGo-hoz kerül.
- A Worker csak a VILMOS X webhely és a helyi fejlesztői címek felől fogad böngészőkérést.
- A Worker nem kér és nem használ AI API-kulcsot.
- A modellfájlok letöltése külső modellterjesztő CDN-ről történik; ez nem AI-inferencia szolgáltatás.
