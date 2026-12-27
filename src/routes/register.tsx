import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/register")({ component: RegisterPage });

function RegisterPage() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [notice,setNotice] = useState("A regisztráció aktiválásához Supabase Auth konfiguráció szükséges.");
  return <main className="auth-page"><section className="auth-card"><Link to="/" className="brand"><span className="brand-mark">V</span> VILMOS X</Link><p className="eyebrow">FIÓK LÉTREHOZÁSA</p><h1>Kezdjük el.</h1><p className="muted">Hozd létre a saját Vilmos X fiókodat.</p><form onSubmit={e=>{e.preventDefault();setNotice("A hitelesítés még nincs bekötve. A Supabase projekt és e-mail megerősítés beállítása szükséges.");}}><label>E-mail<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} /></label><label>Jelszó<input type="password" autoComplete="new-password" minLength={10} required value={password} onChange={e=>setPassword(e.target.value)} /></label><button className="button button-primary button-full" type="submit">Fiók létrehozása</button></form><p className="notice" role="status">{notice}</p><p className="muted">Van már fiókod? <Link to="/login">Belépés</Link></p></section></main>;
}
