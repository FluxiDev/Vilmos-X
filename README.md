# Vilmos X

A Vilmos X egy statikus, magyar nyelvű AI-chat felület Groq modellekkel.

## GitHub Pages

A webhely a GitHub Pages workflow-val települ a `main` ágról. A saját domain beállítása a `CNAME` fájlban található.

A Groq API-kulcsot a chatoldalon a **Kulcs beállítása** gombbal add meg. A kulcs munkamenetenként, a böngészőben marad, és nincs a GitHub repóba írva.

## Helyi indítás

Nyisd meg az `index.html` fájlt egy statikus webszerverről, például:

```powershell
py -m http.server 4173
```
