import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, AudioLines, Code2, FileText, Image, Search, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({ component: WelcomePage });

const features = [
  { icon: Search, title: "Webes kutatás", text: "Forrásokkal alátámasztott válaszok és áttekinthető kutatási folyamat." },
  { icon: FileText, title: "Dokumentumelemzés", text: "PDF- és szövegfájlok feldolgozása, kérdezés a saját anyagaidról." },
  { icon: AudioLines, title: "Hangalapú használat", text: "Beszédfelismerés és felolvasás a böngésző támogatásával." },
  { icon: Image, title: "Képek", text: "Képfeltöltés, képelemzés és konfigurált képgenerálás." },
  { icon: Code2, title: "Kódolás", text: "Tervezés, implementáció, hibakeresés és strukturált fájlkimenet." },
  { icon: Sparkles, title: "Beszélgetési előzmények", text: "A saját beszélgetéseid biztonságos, visszakereshető munkatérben." },
];

function WelcomePage() {
  return (
    <main className="landing">
      <header className="nav wrap">
        <Link to="/" className="brand"><span className="brand-mark">V</span><span>VILMOS X</span></Link>
        <nav className="nav-links"><a href="#funkciok">Funkciók</a><a href="#gyik">GYIK</a></nav>
        <div className="nav-actions"><Link to="/login" className="button button-quiet">Belépés</Link><Link to="/register" className="button button-primary">Kezdés <ArrowUpRight size={16}/></Link></div>
      </header>
      <section className="hero wrap">
        <p className="eyebrow"><span className="status-dot"/> MAGYAR AI MUNKATÉR</p>
        <h1>Gondolkodj tovább.<br/><span>Alkoss szabadabban.</span></h1>
        <p className="hero-copy">Egy letisztult AI-munkatér beszélgetéshez, kutatáshoz, dokumentumokhoz és fejlesztéshez. A fontos dolgokra koncentrálva.</p>
        <div className="hero-actions"><Link to="/register" className="button button-primary button-large">Fiók létrehozása <ArrowUpRight size={17}/></Link><Link to="/login" className="button button-secondary button-large">Már van fiókom</Link></div>
        <p className="hero-footnote">A funkciók elérhetősége a szolgáltatások konfigurációjától függ.</p>
      </section>
      <section id="funkciok" className="features wrap">
        <div className="section-heading"><p className="eyebrow">01 / MUNKAFOLYAMATOK</p><h2>Egy helyen, ami számít.</h2><p>Az eszközök a feladathoz igazodnak, nem fordítva.</p></div>
        <div className="feature-grid">{features.map(({icon: Icon,title,text}) => <article className="feature-card" key={title}><span className="feature-icon"><Icon size={19}/></span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section id="gyik" className="faq wrap"><p className="eyebrow">02 / GYIK</p><h2>Átlátható működés.</h2><details><summary>Elérhető minden funkció azonnal?</summary><p>Az egyes AI-, képgeneráló és fizetési funkciókhoz a megfelelő szolgáltatói konfiguráció szükséges.</p></details><details><summary>Privátak a beszélgetéseim?</summary><p>A tervezett adatmodell felhasználónként választja szét a beszélgetéseket. Élesítés előtt az RLS policy-ket tesztelni kell.</p></details><details><summary>Használhatom telefonon?</summary><p>Igen, a felület mobilra és asztali kijelzőre is készül.</p></details></section>
      <footer className="footer wrap"><span className="brand"><span className="brand-mark small">V</span> VILMOS X</span><span>© {new Date().getFullYear()} Vilmos X</span></footer>
    </main>
  );
}
