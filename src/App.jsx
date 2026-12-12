import React, { useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { DiveSection, ReadSection, ColdSection, PourSection } from './components/Story'
import { Range, SixPack } from './components/Shop'
import Cart from './components/Cart'
import Flavours from './components/Flavours'
import Contact from './components/Contact'
import Wishlist from './components/Wishlist'
import TrackOrder from './components/TrackOrder'
import AuthPortal from './components/AuthPortal'
import Feedback from './components/Feedback'
import {CustomerDashboard,AdminDashboard} from './components/RoleDashboards'
import { useShop } from './store'

gsap.registerPlugin(ScrollTrigger)
export default function App() {
 const toast=useShop(s=>s.toast)
 const [page,setPage]=useState('home')
 const [authMode,setAuthMode]=useState('login')
 const [session,setSession]=useState(()=>{try{return JSON.parse(localStorage.getItem('sipzone-session')||'null')}catch{return null}})
 useEffect(()=>{
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let lenis
  const tick=t=>lenis?.raf(t*1000)
  if(!reduce){lenis=new Lenis({lerp:.085,wheelMultiplier:.95});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0)}
  return()=>{if(lenis){gsap.ticker.remove(tick);lenis.destroy()}}
 },[])
 useEffect(()=>{window.scrollTo({top:0,behavior:'instant'});ScrollTrigger.refresh()},[page])
 const navigate=next=>setPage(next)
 const openAuth=mode=>{setAuthMode(mode);setPage('account')}
 const logout=()=>{localStorage.removeItem('sipzone-session');setSession(null);setPage('home')}
 const pageContent={
  home:<><Hero/><div className="sipin-offer-bands" aria-label="Current SipZone offers"><div className="offer-band-track offer-band-track-left"><div className="offer-band-text">✦ FIRST SIP? GET ₹99 OFF · USE FIRST99 · FLAT 50% OFF SELECTED JUICES · USE FLAT50 · ✦ FIRST SIP? GET ₹99 OFF · USE FIRST99 · FLAT 50% OFF SELECTED JUICES · USE FLAT50 ·</div></div><div className="offer-band-track offer-band-track-right"><div className="offer-band-text">BUY 6 GET 3 FREE · USE BUY6GET3 · MIX ANY FLAVOURS · FRESH DEALS AT SIPZONE ✦ BUY 6 GET 3 FREE · USE BUY6GET3 · MIX ANY FLAVOURS · FRESH DEALS AT SIPZONE ✦</div></div></div><DiveSection/><ReadSection/><ColdSection/><PourSection/><Contact showReviews={false} session={session}/></>,
  benefits:<Flavours onShop={()=>navigate('shop')}/>,
  shop:<><Range/><SixPack/></>,
  cart:<Cart session={session}/>,
  wishlist:<Wishlist/>,
  track:<TrackOrder session={session}/>,
  contact:<Contact showReviews={true} session={session}/>,
  account:<AuthPortal mode={authMode} onMode={setAuthMode} onSuccess={u=>{setSession(u);localStorage.setItem('sipzone-session',JSON.stringify(u));setPage('dashboard')}}/>,
  dashboard:session?.role==='admin'?<AdminDashboard session={session} onLogout={logout}/>:<CustomerDashboard session={session} onLogout={logout} onNavigate={navigate}/>
 }
 if(page==='dashboard'&&!session) return <div className="app-shell"><Nav view="account" onNavigate={navigate} onLogin={()=>openAuth('login')}/><AuthPortal mode="login" onMode={setAuthMode} onSuccess={u=>{setSession(u);localStorage.setItem('sipzone-session',JSON.stringify(u));setPage('dashboard')}}/></div>
 return <div className="app-shell app-view-home"><Nav view={page} onNavigate={navigate} onLogin={()=>openAuth('login')} session={session} onLogout={logout}/><main className={`page-view page-${page}`}>{pageContent[page]||pageContent.home}</main>{toast&&<div className="toast-message" role="status"><span/>{toast}</div>}</div>
}
function Dashboard({session,onLogout,onNavigate}){
 const orders=(()=>{try{return JSON.parse(localStorage.getItem('sipzone-orders')||'[]').filter(o=>o.customer?.email===session?.email)}catch{return []}})()
 const admin=session?.role==='admin'
 const all=(()=>{try{return JSON.parse(localStorage.getItem('sipzone-orders')||'[]')}catch{return []}})()
 return <section className="account-page"><span className="eyebrow">{admin?'SIPZONE ADMIN':'MY SIPZONE'}</span><h1>{admin?'Admin dashboard':'Welcome back'}, <i>{session?.name?.split(' ')[0]}.</i></h1><div className="account-grid"><article><b>{admin?all.length:orders.length}</b><span>{admin?'Total demo orders':'Your orders'}</span></article><article><b>{admin?'12':orders.reduce((s,o)=>s+o.items.reduce((a,i)=>a+i.quantity,0),0)}</b><span>{admin?'Catalogue products':'Cans ordered'}</span></article><article><b>{session?.role?.toUpperCase()}</b><span>Account type</span></article></div><h2>Order history</h2>{(admin?all:orders).length? (admin?all:orders).map(o=><div className="history-row" key={o.id}><b>{o.id}</b><span>{o.items.map(i=>`${i.name} × ${i.quantity}`).join(', ')}</span><strong>₹{o.total}</strong><button onClick={()=>onNavigate('track')}>Track</button></div>):<p>No orders saved in this browser yet.</p>}<div className="account-actions"><button onClick={()=>onNavigate('shop')}>Continue shopping</button><button onClick={onLogout}>Sign out</button></div>{admin&&<p className="demo-warning">Demo admin dashboard. Real multi-user access control requires a secure backend.</p>}</section>
}
