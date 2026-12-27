import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/login")({ component: LoginPage });

function LoginPage() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [notice,setNotice] = useState("A Supabase Auth bekötése után itt lesz elérhető a valódi belépés.");
  return <main className="auth-page"><section className="auth-card"><Link to="/" className="brand"><span className="brand-mark">V</span> VILMOS X</Link><p className="eyebrow">FIÓK</p><h1>Üdv újra.</h1><p className="muted">Jelentkezz be a saját munkateredbe.</p><form onSubmit={e=>{e.preventDefault();setNotice("A hitelesítés még nincs bekötve. Konfiguráld a Supabase Auth szolgáltatást.");}}><label>E-mail<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} /></label><label>Jelszó<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} /></label><button className="button button-primary button-full" type="submit">Belépés</button></form><p className="notice" role="status">{notice}</p><p className="muted">Nincs még fiókod? <Link to="/register">Regisztráció</Link></p></section></main>;
}
