# VILMOS X — helyi AI

A VILMOS X beszélgetőfelülete a modellt közvetlenül a látogató böngészőjében futtatja a WebGPU segítségével.

## Nincs AI API

- Nincs Groq-, OpenAI- vagy más AI-inferencia API.
- Nincs API-kulcs vagy saját AI-backend.
- A beszélgetés és az előzmény a böngésző helyi tárhelyén marad.
- A modell a böngészőben fut; az üzeneteket nem küldi AI-szolgáltató szerverére.
- Az első használatkor a böngésző letölti a WebLLM futtatókörnyezetet és a modell fájljait. Ez statikus program- és modellletöltés, nem távoli AI API-hívás. A fájlok gyorsítótárazódnak, így a következő használat gyorsabb lehet.

## Modell

Elsődleges modell: `Qwen2.5-1.5B-Instruct-q4f16_1-MLC`

Tartalék modell: `Qwen2.5-0.5B-Instruct-q4f16_1-MLC`

A két modell a böngésző eszközén fut. A teljesítmény a készülék GPU-jától, memóriájától és böngészőjétől függ. A nagyobb modell jobb válaszokat adhat, de lassabban indulhat és több memóriát igényelhet.

## Fájlok

- `index.html`: a meglévő VILMOS X chatfelület; a vizuális kialakítás változatlan.
- `ai-core.js`: helyi modellindítás, beszélgetési kontextus és tokenenkénti válaszgenerálás.

## Beszélgetési előzmények

A felület a korábbi beszélgetéseket a `vilmosx-chat-history-v1` localStorage-kulcs alatt tárolja. A modell minden válasznál a legutóbbi 12 üzenetet kapja meg kontextusként.

## Forrásmigráció

A régi `FluxiDev/fluxi-weboldal/vilmosgpt` alkalmazásban a válaszgenerálás főként kézzel írt szabályokra, Wikipedia/DuckDuckGo/Jina webes lekérésekre és külső betöltő szkriptekre épült; nem tartalmazott saját nyelvi modellt. Ezek a hálózati kereső- és API-függőségek nem kerültek át. A VILMOS X új chatfelülete a saját, böngészőben futó nyelvi modellt használja.

## Fejlesztés

A statikus weboldal a GitHub Pages segítségével szolgálható ki. A modell használatához WebGPU-kompatibilis böngésző szükséges.
