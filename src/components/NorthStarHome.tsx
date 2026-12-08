"use client";
import { useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { Footer } from "./Footer";
import styles from "./NorthStarHome.module.css";
const modes = [
 {title:"Plan it myself",body:"I know where I want to go. Help me explore.",mode:"independent"},
 {title:"Plan it with RaMi",body:"I have an idea. Help me shape my journey.",mode:"guided"},
 {title:"Plan to my budget",body:"I know what I can spend. Show me possibilities.",mode:"budget"}
] as const;
const themes = ["tropical","alpine","coastal","golden","urban"] as const;
export function NorthStarHome(){
 const [theme,setTheme]=useState<typeof themes[number]>("tropical");
 const [mode,setMode]=useState<string>("guided");
 const [wish,setWish]=useState("");
 const [saved,setSaved]=useState(false);
 const [error,setError]=useState("");
 function save(){try{sessionStorage.setItem("rm-north-star-draft",JSON.stringify({mode,wish,theme}));setSaved(true);setError("");}catch{setError("Browser storage is unavailable. Your draft remains in this field.");}}
 return <div className={styles.home}>
 <section className={styles.hero} style={{backgroundImage:`linear-gradient(90deg,rgba(9,18,40,.9),rgba(9,18,40,.35)),url('/images/atmosphere/${theme}/hero.jpg')`}}>
 <header className={styles.nav}><Link href="/" aria-label="Rate Manifest home"><Logo/></Link><nav><Link href="/travel-intelligence">Travel intelligence</Link><Link href="/methodology">Our methodology</Link><Link href="/contact">Contact</Link></nav></header>
 <div className={styles.heroInner}><p className={styles.kicker}>TRAVEL DECISION INTELLIGENCE</p><h1>Your next journey begins<br/>with a <em>conversation.</em></h1><p>Dream freely. Explore possibilities. Decide with clarity.</p>
 <div className={styles.panel} id="rami"><div className={styles.rami}><span aria-hidden="true" className={styles.orb}>✦</span><div><strong>Meet RaMi</strong><small>Your travel intelligence companion · preview</small></div></div>
 <label htmlFor="rami-wish">{mode==="budget"?"Tell us your budget and travel wishes":mode==="independent"?"Tell us your destination and travel wishes":"What kind of journey are you dreaming of?"}</label>
 <textarea id="rami-wish" maxLength={1000} value={wish} onChange={e=>{setWish(e.target.value);setSaved(false)}} placeholder="A quiet escape by the sea, somewhere new…"/>
 <div className={styles.actions}><button disabled={!wish.trim()} onClick={save}>Save my travel idea</button><Link href="/?mode=hotels">Explore destination intelligence →</Link></div>
 <p role="status" className={styles.note}>{error || (saved?"Draft saved for this browser session.":"RaMi live conversation and voice are not yet publicly available.")}</p>
 </div></div></section>
 <main><section className={styles.section}><p className={styles.kicker}>YOUR JOURNEY. YOUR WAY.</p><h2>Three ways to begin.</h2><div className={styles.grid}>{modes.map((m,i)=><button key={m.mode} className={styles.card} aria-pressed={mode===m.mode} onClick={()=>{setMode(m.mode);setSaved(false);document.getElementById("rami-wish")?.focus()}}><span>0{i+1}</span><h3>{m.title}</h3><p>{m.body}</p></button>)}</div></section>
 <section className={styles.section}><p className={styles.kicker}>THE ADAPTIVE WORLD</p><h2>Imagine your world.</h2><p>Explore a visual preview of the atmosphere your journey could take. These scenes are inspiration, not verified properties.</p><div className={styles.themes}>{themes.map(t=><button key={t} aria-pressed={theme===t} onClick={()=>{setTheme(t);setSaved(false)}}><img src={`/images/atmosphere/${t}/hero.jpg`} alt={t+" travel inspiration"}/><span>{t}</span></button>)}</div></section>
 <section className={styles.intelligence} id="how-it-works"><p className={styles.kicker}>EVERY RATE. ONE CLEAR DECISION.</p><h2>Intelligence before inventory.</h2><div className={styles.grid}>{[["Discover","Understand your intent and explore relevant possibilities."],["Compare","Consider the facts, trade-offs and suitability."],["Check IQ","Verify commercial rates and conditions when available."]].map(([title,body])=><article key={title} className={styles.card}><h3>{title}</h3><p>{body}</p></article>)}</div><p>Live hotel rates and availability are not currently offered.</p><Link href="/methodology">Understand our methodology →</Link></section>
 <section className={styles.section} id="travel-intelligence"><h2>Travel with clarity.</h2><p>Explore cost reality, smarter choices, transport and local context.</p><Link href="/travel-intelligence">Explore travel intelligence →</Link><h2>Rate Manifest narrows. You decide.</h2></section></main><Footer/></div>;
}
