import React,{useState} from 'react'
import {ShieldCheck,UserRound,LogIn} from 'lucide-react'

const ADMIN_EMAIL='rushi@sipin.com'
const ADMIN_PASSWORD='Admin@123'
const readUsers=()=>{try{const v=JSON.parse(localStorage.getItem('sipzone-users')||'[]');return Array.isArray(v)?v:[]}catch{return []}}

export default function AuthPortal({mode='login',onMode=()=>{},onSuccess=()=>{}}){
 const [tab,setTab]=useState(mode==='register'?'register':'login'),[error,setError]=useState(''),[showRegister,setShowRegister]=useState(mode==='register')
 const switchMode=next=>{setTab(next);setShowRegister(next==='register');onMode(next);setError('')}
 const submit=e=>{
  e.preventDefault();setError('')
  const d=new FormData(e.currentTarget),email=String(d.get('email')||'').trim().toLowerCase(),password=String(d.get('password')||'')
  if(tab==='register'){
   const name=String(d.get('name')||'').trim(),phone=String(d.get('phone')||'').trim()
   if(email===ADMIN_EMAIL){setError('This administrator email is reserved. Please sign in instead.');return}
   if(password.length<6){setError('Use a password with at least 6 characters.');return}
   if(password!==String(d.get('confirm')||'')){setError('Passwords do not match.');return}
   const users=readUsers()
   if(users.some(u=>String(u.email).toLowerCase()===email)){setError('An account with this email already exists.');return}
   const user={name,email,phone,password,role:'customer',createdAt:new Date().toISOString()}
   users.push(user);localStorage.setItem('sipzone-users',JSON.stringify(users))
   onSuccess({name,email,role:'customer'});return
  }
  if(email===ADMIN_EMAIL&&password===ADMIN_PASSWORD){onSuccess({name:'Rushi',email:ADMIN_EMAIL,role:'admin'});return}
  const user=readUsers().find(u=>String(u.email).toLowerCase()===email&&u.password===password)
  if(user){onSuccess({name:user.name||email.split('@')[0],email,role:'customer'});return}
  setError('Email or password is incorrect. If you are new, register below.')
 }
 return <section className="auth-page"><div className="auth-card"><span className="eyebrow">SIPZONE · YOUR ACCOUNT</span><h1>{tab==='login'?'Welcome to':'Create your'} <i>fresh space.</i></h1><p>{tab==='login'?'Sign in to view your order history.':'Create your SipZone customer account.'}</p>
 <div className="auth-tabs"><button className="selected" type="button"><LogIn size={15}/> Login</button></div>
 <form onSubmit={submit} className="auth-form">{tab==='register'&&<><label>Full name<input name="name" required placeholder="Your full name"/></label><label>Phone number<input name="phone" required type="tel" pattern="[0-9+() -]{8,16}" placeholder="+91..."/></label></>}
 <label>Email<input name="email" type="email" required placeholder="you@example.com" autoComplete="email"/></label><label>Password<input name="password" type="password" required minLength="6" placeholder="At least 6 characters" autoComplete={tab==='login'?'current-password':'new-password'}/></label>
 {tab==='register'&&<label>Confirm password<input name="confirm" type="password" required minLength="6" placeholder="Repeat password"/></label>}
 {error&&<p className="auth-error" role="alert">{error}</p>}<button className="auth-submit" type="submit">{tab==='login'?'SIGN IN':'CREATE ACCOUNT'} →</button></form>
 {tab==='login'?<div className="auth-register-line">Don't have an account? <button type="button" onClick={()=>switchMode('register')}>Register here</button></div>:<div className="auth-register-line">Already have an account? <button type="button" onClick={()=>switchMode('login')}>Login here</button></div>}
 <div className="demo-admin"><ShieldCheck size={17}/><span><b>Admin login:</b> Rushi@sipin.com · <b>Password:</b> Admin@123</span></div>
 <p className="demo-warning">This browser-only demo stores customer accounts and orders on this device. Do not use a real or reused password. It is not secure production authentication.</p></div></section>
}
