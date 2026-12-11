import React,{useState} from 'react'
import {ShoppingBag,Menu,X,Heart,UserRound} from 'lucide-react'
import {useShop,cartCount} from '../store'
const links=[['Home','home'],['Benefits','benefits'],['Shop','shop'],['Track Order','track'],['Contact','contact']]
export default function Nav({view='home',onNavigate=()=>{},onLogin=()=>{},session,onLogout}){
 const [open,setOpen]=useState(false),cart=useShop(s=>s.cart),count=cartCount(cart),wish=useShop(s=>s.wishlist.length)
 const go=p=>{setOpen(false);onNavigate(p)}
 return <header className="site-nav-wrap"><nav className="site-nav">
 <button className="brand" onClick={()=>go('home')}><span className="brand-mark">S<span>z</span></span><span>SIP<span>ZONE</span></span></button>
 <div className="nav-links">{links.map(([label,page])=><button key={page} className={view===page?'active':''} onClick={()=>go(page)}>{label}</button>)}</div>
 <button className="wishlist-nav" onClick={()=>go('wishlist')} aria-label="Wishlist"><Heart size={16}/>{wish}</button>
 <button className="cart-pill" onClick={()=>go('cart')}><span>Cart</span><b>{count}</b><ShoppingBag size={15}/></button>
 {session?<button className="account-nav" onClick={()=>go('dashboard')}><UserRound size={16}/>{session.name?.split(' ')[0]}</button>:<button className="account-nav" onClick={onLogin}><UserRound size={16}/>Login</button>}
 <button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></nav>
 {open&&<div className="mobile-drawer">{links.map(([l,p])=><button key={p} onClick={()=>go(p)}>{l}</button>)}<button onClick={()=>go('wishlist')}>Wishlist · {wish}</button><button onClick={()=>go('cart')}>Cart · {count}</button><button onClick={onLogin}>Customer / Admin Login</button></div>}</header>
}
