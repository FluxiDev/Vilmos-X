import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, MessageSquarePlus, Paperclip, Send, Settings2 } from "lucide-react";

export const Route = createFileRoute("/app")({ component: WorkspacePage });

function WorkspacePage() {
  const [prompt,setPrompt] = useState("");
  const [mobileOpen,setMobileOpen] = useState(false);
  const [messages,setMessages] = useState<{role:"user"|"assistant";content:string}[]>([]);
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const value = prompt.trim();
    if (!value) return;
    setMessages(old=>[...old,{role:"user",content:value}]);
    setPrompt("");
  }
  return <main className="workspace">
    <aside className={`sidebar ${mobileOpen?"sidebar-open":""}`}><Link to="/" className="brand"><span className="brand-mark">V</span> VILMOS X</Link><button className="button button-secondary button-full" onClick={()=>setMessages([])}><MessageSquarePlus size={16}/> Új beszélgetés</button><p className="sidebar-label">ELŐZMÉNYEK</p><div className="history-empty">A beszélgetéseid itt jelennek majd meg a hitelesítés és adatbázis bekötése után.</div><div className="sidebar-bottom"><button className="button button-quiet button-full"><Settings2 size={16}/> Beállítások</button><span className="muted tiny">Nincs bejelentkezett felhasználó</span></div></aside>
    <section className="chat-panel"><header className="chat-topbar"><button className="icon-button mobile-only" aria-label="Menü" onClick={()=>setMobileOpen(!mobileOpen)}><Menu size={19}/></button><span className="muted tiny">AI MUNKATÉR</span><span className="mode-pill">Alap mód</span></header>
      <div className="chat-scroll"><div className="chat-content">{messages.length===0?<div className="welcome-chat"><span className="brand-mark hero-mark">V</span><p className="eyebrow">VILMOS X</p><h1>Miben segíthetek?</h1><p className="muted">Kérdezz, tervezz, írj kódot vagy dolgozz a dokumentumaiddal.</p></div>:<div className="message-list">{messages.map((m,i)=><article className={`message message-${m.role}`} key={i}><span className="message-role">{m.role==="user"?"TE":"VILMOS X"}</span><p>{m.content}</p></article>)}</div>}</div></div>
      <div className="composer-wrap"><form className="composer" onSubmit={submit}><textarea rows={2} value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Írd be az üzeneted..." onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();(e.currentTarget.form as HTMLFormElement)?.requestSubmit();}}}/><div className="composer-actions"><button type="button" className="icon-button" aria-label="Fájl csatolása" title="Fájlkezelés a következő fejlesztési fázisban"><Paperclip size={17}/></button><span className="muted tiny">Enter küldés · Shift+Enter új sor</span><button className="send-button" type="submit" disabled={!prompt.trim()} aria-label="Küldés"><Send size={17}/></button></div></form><p className="composer-note">A chat felület alapváza. AI-válasz még nincs bekötve.</p></div>
    </section>
  </main>;
}
