/* VILMOS X kereső — a fluxi-weboldal/vilmosgpt response-quality.js (v4) keresője.
   A weboldal és a chat felület a VILMOS X marad. Csak a keresés egyezik a VilmosGPT-vel:
   Wikipédia REST + DuckDuckGo (Jina), kutatás módban 20+ forrás. */

const simpleDefinitions = {
  kutya: 'A kutya (Canis familiaris) az ember egyik legrégebbi háziállata. A farkas leszármazottja, hűséges társ, őrző, vadásztárs vagy munkakutya is lehet. Sok fajtája van (pl. labrador, német juhász, yorkshire).',
  csivava: 'A csivava (chihuahua) a legkisebb kutyafajták egyike. Mexikóból származik, kicsi, élénk, gyakran merész természetű. Hosszú és rövid szőrű változata is van.',
  chihuahua: 'A csivava (chihuahua) a legkisebb kutyafajták egyike. Mexikóból származik, kicsi, élénk, gyakran merész természetű.',
  labrador: 'A labrador (labrador retriever) barátságos, okos kutyafajta. Gyakori családi és segítő kutya; szeret apportírozni és vízben úszni.',
  'német juhász': 'A német juhász okos, hűséges munkakutya. Gyakran őrző, rendőrségi vagy vakvezető kutya.',
  yorkshire: 'A yorkshire terrier (yorkie) kis termetű, hosszú szőrű kutyafajta. Élénk, bátor, kedvelt társállat.',
  pudli: 'A pudli okos, fürge kutyafajta. Több méretben létezik; kevésbé vedlik.',
  husky: 'A szibériai husky erős, energikus kutyafajta. Eredetileg szánhúzó.',
  macska: 'A macska (Felis catus) kis termetű háziállat. Önálló, ügyes vadász, sokan tartják társállatként. Éjszakai látása kiváló, és jellegzetesen dorombol.',
  teknős: 'A teknős (vagy teknősbéka) páncélos hüllő. A háta és hasa kemény teknővel védett. Van szárazföldi és vízi faja is; lassú mozgású, tojással szaporodik.',
  teknos: 'A teknős (vagy teknősbéka) páncélos hüllő. A háta és hasa kemény teknővel védett. Van szárazföldi és vízi faja is; lassú mozgású, tojással szaporodik.',
  teknősbéka: 'A teknősbéka páncélos hüllő. Kemény teknő védi a testét. Vannak szárazföldi és vízi teknősök.',
  kígyó: 'A kígyó lábatlan hüllő. Hosszú, hajlékony teste van. Van mérges és nem mérges faj is.',
  béka: 'A béka kétéltű: ebihal korában vízben él, felnőttként ugró lábakkal a szárazon is.',
  pók: 'A pók nyolclábú ízeltlábú. Hálót szőhet; nem rovar, hanem pókszabású.',
  méh: 'A méh rovar, nektárt gyűjt és mézet készít. Fontos beporzó.',
  hangya: 'A hangya kis rovar, államokban él.',
  delfin: 'A delfin okos vízi emlős. Úszik, hangokkal kommunikál.',
  cápa: 'A cápa porcos hal, ragadozó. Az óceánokban él.',
  medve: 'A medve nagy termetű emlős (pl. barna medve, jegesmedve).',
  farkas: 'A farkas vadon élő kutyaféle, a házi kutya őse. Falkában vadászik.',
  róka: 'A róka kisebb kutyaféle ragadozó, főleg éjjel aktív.',
  szarvas: 'A szarvas növényevő emlős; a bika agancsot visel.',
  zsiráf: 'A zsiráf a legmagasabb szárazföldi állat, hosszú nyakkal. Afrikában él.',
  majom: 'A majom főemlős: okos, gyakran fán él.',
  pingvin: 'A pingvin röpképtelen madár, ügyesen úszik.',
  papagáj: 'A papagáj színes madár, gyakran beszélni tanítható.',
  ló: 'A ló nagy testű háziállat: lovaglás, fuvar, sport.',
  madár: 'A madár gerinces, általában szárnnyal és tollal; tojással szaporodik.',
  hal: 'A hal vízben élő gerinces, kopoltyúval lélegzik.',
  egér: 'Az egér kis rágcsáló.',
  nyúl: 'A nyúl hosszú fülű, ugró állat.',
  tehén: 'A tehén a szarvasmarha nősténye; tejet ad.',
  disznó: 'A disznó (sertés) háziállat, főleg húsáért tartják.',
  birka: 'A birka (juh) háziállat, gyapjáért és húsáért tartják.',
  oroszlán: 'Az oroszlán nagy ragadozó macskaféle, a „vadak királya”.',
  tigris: 'A tigris a legnagyobb macskaféle, csíkos bundával.',
  elefánt: 'Az elefánt a legnagyobb szárazföldi emlős; ormánya és agyarai vannak.',
  tv: 'A TV (televízió) eszköz és média mozgóképhez és hanghoz: filmek, sorozatok, hírek.',
  tévé: 'A TV (televízió) eszköz és média mozgóképhez és hanghoz: filmek, sorozatok, hírek.',
  televízió: 'A televízió kép- és hangátviteli rendszer, illetve a készülék.',
  televizio: 'A televízió kép- és hangátviteli rendszer, illetve a készülék.',
  vonat: 'A vonat vasúti jármű: mozdony és kocsik a síneken.',
  autó: 'Az autó motorral hajtott, kerekes személygépkocsi.',
  busz: 'A busz (autóbusz) több utas szállítására való közúti jármű.',
  repülő: 'A repülőgép levegőben közlekedő jármű.',
  kerékpár: 'A kerékpár kétkerekű, emberi erővel hajtott jármű.',
  számítógép: 'A számítógép elektronikus eszköz: programok, számolás, tárolás.',
  laptop: 'A laptop hordozható számítógép.',
  telefon: 'A telefon kommunikációs eszköz; az okostelefon appokat is futtat.',
  internet: 'Az internet a világ hálózatainak összekapcsolt rendszere.',
  ai: 'Az AI (mesterséges intelligencia) tanuló, döntő, emberhez hasonlóan válaszoló rendszerek.',
  'mesterséges intelligencia': 'Az AI tanuló, döntő, emberhez hasonlóan válaszoló számítógépes rendszerek.',
  robot: 'A robot programozható gép.',
  nap: 'A Nap a Naprendszer központi csillaga.',
  hold: 'A Hold a Föld természetes műholdja.',
  föld: 'A Föld a Naprendszer harmadik bolygója, ahol élünk.',
  víz: 'A víz (H₂O) az élet alapja.',
  oxigén: 'Az oxigén a levegő kb. 21%-a; a légzéshez kell.',
  gravitáció: 'A gravitáció a testek közötti vonzóerő.',
  energia: 'Az energia a munka végzésére való képesség.',
  atom: 'Az atom a kémiai elemek legkisebb jellemző részecskéje.',
  sejt: 'A sejt az élőlények alapvető építőegysége.',
  dna: 'A DNS az örökítőanyagot tároló molekula.',
  dns: 'A DNS az örökítőanyagot tároló molekula.',
  programozás: 'A programozás: kóddal utasítod a számítógépet.',
  algoritmus: 'Az algoritmus lépésről lépésre leírt megoldási módszer.',
  wifi: 'A Wi-Fi vezeték nélküli internetkapcsolat.',
  bluetooth: 'A Bluetooth rövid távú vezeték nélküli kapcsolat.',
  okostelefon: 'Az okostelefon modern mobiltelefon appokkal és internettel.',
  google: 'A Google tech cég; legismertebb a keresője.',
  youtube: 'A YouTube a legnagyobb videómegosztó oldal.',
  facebook: 'A Facebook közösségi oldal.',
  instagram: 'Az Instagram fénykép- és videómegosztó app.',
  tiktok: 'A TikTok rövid videós app.',
  minecraft: 'A Minecraft sandbox játék: építés, túlélés, bányászat.',
  roblox: 'A Roblox online játékplatform.',
  squishmallow: 'A Squishmallow puha plüssfigura márka.'
};

const storageKey = "vilmosx-search-memory-v1";
let currentMode = "learn";
let conversationHistory = [];

function loadKnowledge() {
  try { return JSON.parse(localStorage.getItem(storageKey) || "[]"); } catch { return []; }
}
function saveKnowledge() { localStorage.setItem(storageKey, JSON.stringify(knowledge)); }
let knowledge = loadKnowledge();

function renderMemoryList() {}

export function setMode(mode) {
  currentMode = mode === "research" ? "research" : "learn";
  return currentMode;
}
export function getMode() { return currentMode; }
export function syncHistory(messages) {
  conversationHistory = (Array.isArray(messages) ? messages : []).map(function (m) {
    return {
      role: m.role === "assistant" ? "bot" : "user",
      text: String(m.content || "")
    };
  });
}

function detectLang(text) {
  var t = String(text || "").toLowerCase().trim();
  if (!t) return "hu";
  if (/[áéíóöőúüű]/.test(t)) return "hu";
  var huWords = ["mi","az","egy","hogy","nem","van","vagy","kell","lehet","miért","hogyan","mennyi","ki","hol","mikor","köszönöm","szia","igen","kérem","segíts","magyar"];
  var enWords = ["what","who","where","when","why","how","the","is","are","was","were","this","that","please","hello","thanks","thank","can","you","tell","me","about","define","meaning"];
  var words = t.replace(/[^\p{L}\s]/gu, " ").split(/\s+/).filter(Boolean);
  var hu = 0, en = 0;
  words.forEach(function (w) {
    if (huWords.indexOf(w) >= 0) hu++;
    if (enWords.indexOf(w) >= 0) en++;
  });
  if (en > hu && en >= 1) return "en";
  if (en >= 1 && !/[áéíóöőúüű]/.test(t) && /^[a-z0-9\s?'".,!-]+$/i.test(t)) return "en";
  return "hu";
}
function ensureLang(reply, lang) {
  var r = String(reply || "").trim();
  if (!r) return lang === "en" ? "I could not find a good answer. Try rephrasing." : "Nem találtam jó választ. Próbáld másképp megfogalmazni.";
  return r;
}
function personalizeReply(reply, mode, lang) {
  lang = lang || "hu";
  var base = String(reply || "").trim();
  if (!base) return lang === "en" ? "I will try to give the best answer I can." : "Próbálom megadni a lehető legjobb választ.";
  return ensureLang(base, lang);
}
function isOnline() {
  try { if (typeof navigator !== "undefined" && navigator.onLine === false) return false; } catch (e) {}
  return true;
}
function rememberFact(text) {
  const cleaned = text.trim();
  if (!cleaned) return false;
  if (!knowledge.includes(cleaned)) { knowledge.push(cleaned); saveKnowledge(); }
  return true;
}
function tryEvaluateMath(text) {
  var match = String(text || "").match(/-?\d+(?:\s*[-+*/^]\s*-?\d+)+/);
  if (!match) return null;
  try {
    var expr = match[0].replace(/\s+/g, "");
    if (!/^-?\d+(?:[-+*/^]-?\d+)+$/.test(expr)) return null;
    var result = Function('"use strict"; return (' + expr + ")")();
    if (Number.isFinite(result)) return "A számítás eredménye: " + result;
  } catch (e) {}
  return null;
}
function isGreeting(text) {
  var lower = String(text || "").toLowerCase().trim();
  return /^(szia|hello|hey|hi|jó napot|sziasztok|üdv)\b/i.test(lower) || lower === "szia" || lower === "hello" || lower === "hi";
}
function isAboutHistory(text) {
  var lower = String(text || "").toLowerCase();
  var patterns = ["előbb miről","miről beszéltünk","mit mondtál","mit kérdeztem","emlékszel","korábban","előző","összefoglal","miről volt szó","mit beszéltünk","what did we talk","summarize"];
  return patterns.some(function (p) { return lower.indexOf(p) >= 0; });
}
function summarizeConversation() {
  var real = conversationHistory.filter(function (m) { return m.role === "user" || m.role === "bot"; });
  if (real.length < 2) return "Még alig beszéltünk. Kérdezz bármit.";
  var lines = [];
  real.slice(-8).forEach(function (m) {
    var who = m.role === "user" ? "Te" : "Én";
    var short = m.text.replace(/\s+/g, " ").trim().slice(0, 120);
    lines.push("• " + who + ": " + short + (m.text.length > 120 ? "…" : ""));
  });
  return "Erről beszéltünk:\n\n" + lines.join("\n");
}
function extractDefinitionKey(text) {
  var lower = String(text || "").toLowerCase().trim();
  var m = lower.match(/^(?:mi\s+az\s+a|mi\s+az|mi\s+a|mit\s+jelent\s+a|mit\s+jelent)\s+(.+?)\s*[?.!]*$/i);
  if (m) return m[1].replace(/[?.!]+$/g, "").trim();
  m = lower.match(/^(?:mi\s+ez\s+a|mi\s+ez)\s+(.+?)\s*[?.!]*$/i);
  if (m) return m[1].replace(/[?.!]+$/g, "").trim();
  m = lower.match(/^(?:what\s+is\s+(?:a|an|the)?|define|what\s+does)\s+(.+?)\s*[?.!]*$/i);
  if (m) return m[1].replace(/[?.!]+$/g, "").trim();
  return null;
}
function localSmartAnswer(text, lang) {
  lang = lang || detectLang(text);
  var lower = String(text || "").toLowerCase().trim();
  if (lang === "en") {
    if (/\b(what is your name|who are you)\b/.test(lower)) return "My name is VILMOS X. I look things up on the web.";
    if (/\bjoke\b/.test(lower)) return "Why do computers never tell jokes? Because they always hit Enter too soon.";
    if (/\b(thank|thanks)\b/.test(lower)) return "You are welcome! Ask me anything else.";
    if (/\b(help|help me)\b/.test(lower) || lower === "help") return "Of course! Tell me what you need help with.";
  }
  if (lower.indexOf("mi a neved") >= 0 || lower.indexOf("ki vagy") >= 0) return "A nevem VILMOS X. A neten keresek választ a kérdéseidre.";
  if (lower.indexOf("vicc") >= 0) return "Miért nem mondja a számítógép a viccet? Mert a billentyűzeten van egy kis „enter” problémája.";
  if (lower.indexOf("köszönöm") >= 0 || lower.indexOf("koszonom") >= 0) return "Szívesen! Ha van még kérdésed, csak írd meg.";
  if (/\bkocsi\b/i.test(lower) && /(honnan|honan|ered|származ|neve|hívják|hivjak|jöt{1,2}|jott)/i.test(lower)) {
    return "A „kocsi” szó a magyarországi Kocs község nevéből ered. A 15. században itt készítettek olyan könnyű, gyors és kényelmes, ló vontatta járműveket, amelyeket kocsi szekérnek neveztek. A járműtípus Európa-szerte elterjedt, és a neve más nyelvekbe is átkerült (például a német Kutsche és az angol coach szóba).";
  }
  var defKey = extractDefinitionKey(text);
  if (defKey) {
    var keys = Object.keys(simpleDefinitions);
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      if (defKey === key || defKey.indexOf(key) >= 0 || key.indexOf(defKey) >= 0) return simpleDefinitions[key];
    }
  }
  var keys2 = Object.keys(simpleDefinitions);
  for (var j = 0; j < keys2.length; j++) {
    var k = keys2[j];
    if (lower === k || lower === "mi az a " + k || lower === "mi a " + k || lower === "mi az " + k) return simpleDefinitions[k];
  }
  if (lower.indexOf("cpu") >= 0 && lower.indexOf("ram") >= 0) return "CPU = agy (számol). RAM = munkaasztal.";
  if (lower.indexOf("segíts") >= 0 || lower === "help") return lang === "en" ? "Of course! Tell me what you need." : "Persze! Mondd el, miben segíthetek.";
  return null;
}
function shouldSearchWeb(text) {
  var lower = String(text || "").toLowerCase();
  if (!lower || lower.length < 3) return false;
  if (isGreeting(lower) || isAboutHistory(lower)) return false;
  if (lower.indexOf("mi a neved") >= 0 || lower.indexOf("vicc") >= 0 || lower.indexOf("jegyezz meg") >= 0 || lower.indexOf("köszönöm") >= 0) return false;
  if (localSmartAnswer(text)) return false;
  return true;
}
function fallbackAnswer(msg, lang) {
  lang = lang || detectLang(msg || "");
  if (lang === "en") {
    if (currentMode === "research") return "I could not find a clear source for this. Please rephrase more specifically.";
    return "I could not find a reliable answer. Try rephrasing your question.";
  }
  if (currentMode === "research") return "Erről most nem találtam elég tiszta forrást. Fogalmazd meg konkrétabban.";
  return "Erről most nem találtam megbízható választ. Próbáld meg másképp megfogalmazni a kérdést.";
}

/* response-quality v4 – Wikipedia + DuckDuckGo always; research = 20+ trusted sources */
function isBadWebText(s) {
  if (!s || s.length < 40) return true;
  var lower = String(s).toLowerCase();
  var bad = [
    'javascript:print', 'lapinformációk', 'lapinformaciok', 'fájl feltöltése', 'fajl feltoltese',
    'nyomtatható változat', 'nyomtathato valtozat', 'nyomtatás', 'page contents not supported',
    'markdown content', 'navigation menu', 'skip to content', 'wikimédia commons', 'wikimedia commons',
    'article wizard', 'osztály rendszertan', 'médiaállomány', 'alternatively, you can',
    'cookie', 'sign in', 'log in', 'create an account', 'edit source', 'view history',
    'disambiguation', 'may refer to', 'létrehozás', 'áthelyezés', 'eszközök',
    'permanent link', 'page information', 'cite this page', 'download as pdf',
    'upload file', 'printable version', 'what links here', 'you are making too many requests',
    'enable javascript', 'captcha', 'privacy policy', 'terms of service', 'accept all cookies',
    'subscribe now', 'related searches', 'did you mean'
  ];
  for (var i = 0; i < bad.length; i++) if (lower.indexOf(bad[i]) >= 0) return true;
  if ((s.match(/\|/g) || []).length > 8) return true;
  return false;
}

async function fetchOneUrl(url, ms) {
  if (typeof isOnline === 'function' && !isOnline()) {
    var err = new Error('offline'); err.code = 'OFFLINE'; throw err;
  }
  var text = await fetchTextOnce(url, ms);
  if (text) return text;
  // Jina néha 401-et ad névtelen kérésre. Ilyenkor ugyanazt a Wikipedia/DuckDuckGo címet közvetlenül kérjük le.
  if (String(url).indexOf('https://r.jina.ai/') === 0) {
    return fetchTextOnce(String(url).slice('https://r.jina.ai/'.length), ms);
  }
  return null;
}

async function fetchTextOnce(url, ms) {
  try {
    var c = new AbortController();
    var t = setTimeout(function () { c.abort(); }, ms || 7000);
    var r = await fetch(url, {
      headers: { Accept: 'text/plain, text/html, application/json, */*' },
      signal: c.signal
    });
    clearTimeout(t);
    if (!r.ok) return null;
    return await r.text();
  } catch (e) {
    if (e && e.code === 'OFFLINE') throw e;
    return null;
  }
}

function parseExtract(raw) {
  var t = String(raw || '');
  if (!t || t.length < 30 || /too many requests/i.test(t)) return '';

  // Wikipedia REST API: use only its actual extract field.
  try {
    var j = JSON.parse(t);
    if (j && j.extract && String(j.extract).length > 40 && !isBadWebText(j.extract)) {
      return String(j.extract).replace(/\s+/g, ' ').trim();
    }
  } catch (e0) {}

  var m = t.match(/"extract"\s*:\s*"((?:\\.|[^"\\])*)"/);
  if (m) {
    try {
      var ex = JSON.parse('"' + m[1] + '"');
      if (ex && ex.length > 40 && !isBadWebText(ex)) return ex.replace(/\s+/g, ' ').trim();
    } catch (e) {}
  }

  // Remove DuckDuckGo's correction banner and UI labels, even when Jina
  // places several elements on one line. Keep the actual result title/snippet.
  t = t
    .replace(/Including results for\s+[^(\r\n]+/gi, ' ')
    .replace(/Search only for\s+[^(\r\n]+/gi, ' ')
    .replace(/DuckDuckGo/gi, ' ')
    .replace(/!?\s*Image\s*\d+\s*/gi, ' ')
    .replace(/^.*(?:Including results for|Search only for|DuckDuckGo).*$/gim, ' ');
  if (t.indexOf('Markdown Content:') >= 0) {
    t = t.split('Markdown Content:').slice(1).join(' ');
  }

  var lines = t.split(/\r?\n/);
  var useful = [];
  var skipLine = /^(Title|URL Source|Published|Warning|Markdown Content|Including results for|Search only for|DuckDuckGo|Images?|Videos?|News|Maps|Shopping|All results|Next|Previous)\s*:/i;
  for (var li = 0; li < lines.length; li++) {
    var line = lines[li].trim();
    if (!line || skipLine.test(line)) continue;
    // Never let search-engine redirect URLs or URL-only result rows become an answer.
    if (/https?:\/\/[^\s)]*(?:uddg=|\/l\/\?|duckduckgo\.com|s\.jina\.ai)/i.test(line)) continue;
    if (/^(?:[#>*_| -]+)?(?:images?|videos?|news|maps|shopping|settings|safe search|feedback|more results)\b/i.test(line)) continue;
    line = line.replace(/^#{1,6}\s*/, '')
      .replace(/^\[[^\]]+\]\(https?:\/\/[^)]+\)\s*:?\s*/, '')
      .replace(/https?:\/\/\S+/gi, ' ')
      .replace(/[#>*_|\[\]{}]/g, ' ')
      .replace(/\s+/g, ' ').trim();
    if (line.length < 45) continue;
    if (/including results for|search only for|duckduckgo|related searches|did you mean|images? for\b/i.test(line)) continue;
    if (!isBadWebText(line)) useful.push(line);
  }

  // Prefer descriptive result text, not search-page interface fragments.
  var candidates = useful.filter(function (line) {
    return line.length >= 65 && !/^(web results|search results|result for)\b/i.test(line);
  });
  if (!candidates.length) return '';
  var out = [];
  var total = 0;
  for (var i = 0; i < candidates.length; i++) {
    var sentence = candidates[i];
    if (out.some(function (existing) {
      return existing.toLowerCase().slice(0, 70) === sentence.toLowerCase().slice(0, 70);
    })) continue;
    out.push(sentence);
    total += sentence.length;
    if (total >= 650 || out.length >= 4) break;
  }
  var result = out.join(' ').replace(/\s+/g, ' ').trim();
  return result.length >= 50 && !isBadWebText(result) ? result : '';
}

function jina(url) {
  return 'https://r.jina.ai/' + url;
}

function cleanTopic(question) {
  var q = String(question || '').trim();
  var topic = q
    .replace(/^honnan\s+jött\s+(?:a\s+)?(.+?)\s+neve\s*[?.!]*$/i, '$1')
    .replace(/^honnan\s+ered\s+(?:a\s+)?(.+?)\s+neve\s*[?.!]*$/i, '$1')
    .replace(/^(mi az a|mi a|mi az|mit jelent|mi ez a|mi ez|what is|what are|who is|define|hogyan|how)\s+/i, '')
    .replace(/[?.!]+$/g, '')
    .trim() || q;
  return topic.slice(0, 90);
}

/** Normál mód: Wiki + DuckDuckGo. Kutatás: +20 megbízható forrás. */
function buildSearchUrls(question, lang) {
  var topic = cleanTopic(question);
  var q = String(question || '').trim();
  var enc = encodeURIComponent(topic);
  var encQ = encodeURIComponent(q);
  var encHu = encodeURIComponent(topic + ' magyarázat');
  var encEn = encodeURIComponent(topic + ' explained');
  var urls = [];

  if (lang === 'en') {
    urls.push(jina('https://en.wikipedia.org/api/rest_v1/page/summary/' + enc));
  } else {
    urls.push(jina('https://hu.wikipedia.org/api/rest_v1/page/summary/' + enc));
    urls.push(jina('https://en.wikipedia.org/api/rest_v1/page/summary/' + enc));
  }
  // Use Jina's dedicated SERP endpoint, not DuckDuckGo's HTML interface.
  // The HTML endpoint returns navigation and redirect URLs that are not answer content.
  urls.push('https://s.jina.ai/?q=' + (lang === 'en' ? encEn : encHu));
  urls.push('https://s.jina.ai/?q=' + encQ);

  var isResearch = (typeof currentMode !== 'undefined' && currentMode === 'research');
  if (!isResearch) return urls;

  urls.push(jina('https://hu.wikipedia.org/wiki/' + enc));
  urls.push(jina('https://en.wikipedia.org/wiki/' + enc));
  urls.push('https://s.jina.ai/?q=' + encodeURIComponent(topic + ' overview'));
  urls.push('https://s.jina.ai/?q=' + encodeURIComponent(topic + ' guide'));
  urls.push('https://s.jina.ai/?q=' + encodeURIComponent('"' + topic + '"'));
  urls.push(jina('https://www.britannica.com/search?query=' + enc));
  urls.push(jina('https://simple.wikipedia.org/wiki/' + enc));
  urls.push(jina('https://www.wikidata.org/w/index.php?search=' + enc));
  urls.push(jina('https://developer.mozilla.org/en-US/search?q=' + enc));
  urls.push(jina('https://stackoverflow.com/search?q=' + enc));
  urls.push(jina('https://github.com/search?q=' + enc + '&type=repositories'));
  urls.push(jina('https://en.wikibooks.org/wiki/Special:Search?search=' + enc));
  urls.push(jina('https://www.bbc.com/search?q=' + enc));
  urls.push(jina('https://www.reuters.com/site-search/?query=' + enc));
  urls.push(jina('https://www.nationalgeographic.com/search?q=' + enc));
  urls.push(jina('https://www.scientificamerican.com/search/?q=' + enc));
  urls.push(jina('https://hu.wikibooks.org/wiki/Special:Search?search=' + enc));
  urls.push(jina('https://www.arcanum.com/hu/search/?query=' + enc));
  urls.push(jina('https://web.archive.org/web/' + 'https://en.wikipedia.org/wiki/' + enc));
  urls.push('https://s.jina.ai/?q=' + encodeURIComponent(topic + ' site:edu'));
  urls.push('https://s.jina.ai/?q=' + encodeURIComponent(topic + ' site:gov'));

  return urls;
}

async function fetchWebAnswer(question, lang) {
  lang = lang || (typeof detectLang === 'function' ? detectLang(question) : 'hu');
  var q = String(question || '').trim();
  if (!q) return null;

  var urls = buildSearchUrls(q, lang);
  var isResearch = (typeof currentMode !== 'undefined' && currentMode === 'research');
  var collected = [];
  var seen = {};

  var batchSize = isResearch ? 4 : 3;
  for (var i = 0; i < urls.length; i += batchSize) {
    var batch = urls.slice(i, i + batchSize);
    var results = await Promise.all(batch.map(function (u) {
      return fetchOneUrl(u, isResearch ? 6000 : 8000).catch(function () { return null; });
    }));
    for (var j = 0; j < results.length; j++) {
      var raw = results[j];
      if (!raw) continue;
      var extract = parseExtract(raw);
      if (!extract || extract.length < 50 || isBadWebText(extract)) continue;
      var key = extract.slice(0, 80).toLowerCase();
      if (seen[key]) continue;
      seen[key] = true;
      collected.push(extract.slice(0, 400));
      if (!isResearch && collected.length >= 1) break;
      if (isResearch && collected.length >= 6) break;
    }
    if (!isResearch && collected.length >= 1) break;
    if (isResearch && collected.length >= 6) break;
  }

  if (!collected.length) return null;

  if (!isResearch) {
    var ans = collected[0];
    var d = Math.max(ans.lastIndexOf('.'), ans.lastIndexOf('!'), ans.lastIndexOf('?'));
    if (d > 80) ans = ans.slice(0, d + 1);
    return ans;
  }

  var merged = [];
  var total = 0;
  for (var k = 0; k < collected.length; k++) {
    var piece = collected[k];
    var dd = Math.max(piece.lastIndexOf('.'), piece.lastIndexOf('!'), piece.lastIndexOf('?'));
    if (dd > 60) piece = piece.slice(0, dd + 1);
    if (isBadWebText(piece)) continue;
    merged.push('• ' + piece);
    total += piece.length;
    if (total > 900 || merged.length >= 5) break;
  }
  if (!merged.length) return collected[0];
  return 'Kutatás (több forrás alapján):\n\n' + merged.join('\n\n');
}

function buildFriendlyReply(webText) {
  var raw = String(webText || '').trim();
  if (!raw || raw.length < 40 || isBadWebText(raw)) return null;
  if (raw.indexOf('Kutatás (több forrás') === 0) return raw.slice(0, 1200);
  var a = raw.slice(0, 550).trim();
  var lastDot = Math.max(a.lastIndexOf('.'), a.lastIndexOf('!'), a.lastIndexOf('?'));
  if (lastDot > 80) a = a.slice(0, lastDot + 1);
  if (isBadWebText(a)) return null;
  return a;
}

function shouldSearchWebAlways(text) {
  var lower = String(text || '').toLowerCase().trim();
  if (!lower || lower.length < 2) return false;
  if (typeof isGreeting === 'function' && isGreeting(lower)) return false;
  if (typeof isAboutHistory === 'function' && isAboutHistory(lower)) return false;
  if (lower.indexOf('mi a neved') >= 0 || lower.indexOf('vicc') >= 0) return false;
  if (lower.indexOf('jegyezz meg') >= 0 || lower.indexOf('emlékezz') >= 0) return false;
  if (lower.indexOf('köszönöm') >= 0 || lower.indexOf('koszonom') >= 0) return false;
  return true;
}

export async function answerUser(text) {
  var msg = String(text || '').trim();
  var lower = msg.toLowerCase();
  var lang = typeof detectLang === 'function' ? detectLang(msg) : 'hu';
  try {
    if (!msg) return lang === 'en' ? 'Type something so I can answer.' : 'Írj valamit, hogy tudjak válaszolni.';
    if (typeof isAboutHistory === 'function' && isAboutHistory(msg)) return summarizeConversation();
    if (lower.indexOf('jegyezz meg') >= 0 || lower.indexOf('emlékezz') >= 0) {
      var fact = msg.replace(/^(jegyezz meg|tanulj meg|emlékezz|emlékezz meg)[:\s-]*/i, '').replace(/^hogy\s+/i, '').trim();
      if (fact && typeof rememberFact === 'function') {
        rememberFact(fact);
        if (typeof renderMemoryList === 'function') renderMemoryList();
        return lang === 'en' ? ('Got it, I remembered: ' + fact) : ('Rendben, megjegyeztem: ' + fact);
      }
    }
    if (typeof knowledge !== 'undefined' && knowledge && knowledge.length) {
      var known = knowledge.find(function (item) {
        return lower.indexOf(String(item).toLowerCase()) >= 0 && String(item).length > 3;
      });
      if (known) return (lang === 'en' ? 'From what I remember: ' : 'A korábbi emlékeim szerint: ') + known;
    }
    if (typeof tryEvaluateMath === 'function') {
      var mathAnswer = tryEvaluateMath(msg);
      if (mathAnswer) return mathAnswer;
    }
    if (typeof isGreeting === 'function' && isGreeting(msg)) {
      return lang === 'en'
        ? 'Hi! Ask me anything – I will look it up on the web.'
        : 'Szia! Kérdezz bármit – a neten keresek választ.';
    }
    if (typeof localSmartAnswer === 'function') {
      var local = localSmartAnswer(msg, lang);
      if (local) {
        return typeof personalizeReply === 'function'
          ? personalizeReply(local, currentMode, lang)
          : local;
      }
    }

    if (shouldSearchWebAlways(msg) || (typeof shouldSearchWeb === 'function' && shouldSearchWeb(msg))) {
      try {
        var webText = await fetchWebAnswer(msg, lang);
        var baseReply = buildFriendlyReply(webText);
        if (baseReply) {
          return typeof personalizeReply === 'function'
            ? personalizeReply(baseReply, currentMode, lang)
            : baseReply;
        }
      } catch (webErr) {
        if (webErr && webErr.code === 'OFFLINE') throw webErr;
      }
    }

    var fb = typeof fallbackAnswer === 'function'
      ? fallbackAnswer(msg, lang)
      : (lang === 'en'
        ? 'I could not find a clear answer online. Try rephrasing.'
        : 'Nem találtam egyértelmű választ a neten. Próbáld meg másképp megfogalmazni.');
    return typeof personalizeReply === 'function' ? personalizeReply(fb, currentMode, lang) : fb;
  } catch (fatal) {
    if (fatal && fatal.code === 'OFFLINE') throw fatal;
    console.warn('answerUser', fatal);
    return lang === 'en'
      ? 'Something went wrong while searching. Please try again.'
      : 'Hiba történt a keresés közben. Próbáld újra.';
  }
}

