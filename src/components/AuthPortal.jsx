import React,{useState} from 'react'
import {ShieldCheck,UserRound,LogIn} from 'lucide-react'
export default function AuthPortal({mode='login',onMode=()=>{},onSuccess=()=>{}}){
 const [tab,setTab]=useState(mode),[error,setError]=useState(''),[message,setMessage]=useState('')
 const submit=e=>{e.preventDefault();setError('');setMessage('');const d=new FormData(e.currentTarget),identifier=String(d.get('email')).trim().toLowerCase(),email=identifier.includes('@')?identifier:(identifier==='admin'?'admin@sipzone.demo':'customer@sipzone.demo'),password=String(d.get('password'))
 try{
  const users=JSON.parse(localStorage.getItem('sipzone-users')||'[]')
  if(tab==='register'){
   const name=String(d.get('name')).trim(),phone=String(d.get('phone')).trim(),role=String(d.get('role'))
   if(users.some(u=>u.email===email)){setError('An account with this email already exists.');return}
   if(password.length<6){setError('Use a password with at least 6 characters.');return}
   const user={name,email,phone,password,role:role==='admin'?'customer':role,createdAt:new Date().toISOString()}
   users.push(user);localStorage.setItem('sipzone-users',JSON.stringify(users));onSuccess({name,email,role:user.role});return
  }
  const user=users.find(u=>u.email===email&&u.password===password)
  if(user){onSuccess({name:user.name,email:user.email,role:user.role});return}
  if((identifier==='admin'||email==='admin@sipzone.demo')&&password==='Admin@123'){onSuccess({name:'Sipin Admin',email,role:'admin'});return}
  if((identifier==='customer'||email==='customer@sipzone.demo')&&password==='Customer@123'){onSuccess({name:'Sipin Customer',email,role:'customer'});return}
  setError('Email or password is incorrect. New? Create an account first.')
 }catch{setError('Unable to access browser storage.')}
 }
 return <section className="auth-page"><div className="auth-card"><span className="eyebrow">SIPZONE · YOUR ACCOUNT</span><h1>{tab==='login'?'Welcome to':'Create your'} <i>fresh space.</i></h1><p>Sign in to view your order history, or register to get started.</p>
 <div className="auth-tabs"><button className={tab==='login'?'selected':''} onClick={()=>{setTab('login');onMode('login')}}><LogIn size={15}/> Login</button><button className={tab==='register'?'selected':''} onClick={()=>{setTab('register');onMode('register')}}><UserRound size={15}/> Register</button></div>
 <form onSubmit={submit} className="auth-form">{tab==='register'&&<><label>Full name<input name="name" required placeholder="Your full name"/></label><label>Phone number<input name="phone" required type="tel" pattern="[0-9+() -]{8,16}" placeholder="+91..."/></label><label>Account type<select name="role"><option value="customer">Customer</option><option value="customer">Admin access (invitation required)</option></select></label></>}
 <label>Email<input name="email" type="text" required placeholder="User ID or email address"/></label><label>Password<input name="password" type="password" required minLength="6" placeholder="At least 6 characters"/></label>
 {tab==='register'&&<label>Confirm password<input name="confirm" type="password" required minLength="6" onInput={e=>{const f=e.currentTarget.form;f.elements.password.setCustomValidity(e.target.value===f.elements.password.value?'':'Passwords do not match')}} placeholder="Repeat password"/></label>}
 {error&&<p className="auth-error">{error}</p>}<button className="auth-submit" type="submit">{tab==='login'?'SIGN IN':'CREATE ACCOUNT'} →</button></form>
 <div className="demo-admin"><ShieldCheck size={17}/><span><b>Demo customer:</b> customer / Customer@123 · <b>Demo admin:</b> admin / Admin@123</span></div>
 <p className="demo-warning">Prototype authentication stores demo accounts in this browser. Do not use real passwords. Admin registration cannot grant admin privileges.</p></div></section>
}
