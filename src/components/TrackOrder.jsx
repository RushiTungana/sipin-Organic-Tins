import React,{useMemo,useState} from 'react'
import { Search } from 'lucide-react'
const stages=['Placed','Packed','Shipped','Out for Delivery','Delivered']
const readOrders=()=>{try{return JSON.parse(localStorage.getItem('sipzone-orders')||'[]')}catch{return []}}
export default function TrackOrder({session}){
 const [id,setId]=useState(''); const [order,setOrder]=useState(null); const [message,setMessage]=useState('')
 const isAdmin=session?.role==='admin'
 const visibleOrders=useMemo(()=>{const all=readOrders();return isAdmin?all:session?.email?all.filter(o=>o.customer?.email?.toLowerCase()===session.email.toLowerCase()):[]},[session,isAdmin])
 const search=()=>{const found=visibleOrders.find(o=>o.id.toLowerCase()===id.trim().toLowerCase());setOrder(found||null);setMessage(found?'':'Order ID not found in your order history.')}
 return <section id="track-order" className="track-page"><span className="eyebrow">SIPZONE · ORDER UPDATES</span><h2>Track your <i>order.</i></h2><p>Enter the Order ID shown after your demo checkout.</p>
 <div className="track-search"><input value={id} onChange={e=>setId(e.target.value)} placeholder="Example: SZ-1234567"/><button onClick={search}><Search size={16}/> Track</button></div>
 {message&&<p className="track-message">{message}</p>}
 {order&&<div className="track-result"><h3>Order {order.id}</h3><p>{order.items?.map(i=>`${i.name} × ${i.quantity}`).join(' · ')}</p><b>₹{order.total}</b><div className="track-steps">{stages.map((stage,i)=><div className={`track-step ${i<=stages.indexOf(order.status||'Placed')?'done':''}`} key={stage}><span>{i+1}</span><b>{stage}</b></div>)}</div><small>Payment: {order.paymentMethod} · Saved in this browser</small></div>}
 <div className="track-history"><h3>Previous order history</h3>{visibleOrders.length?visibleOrders.slice().sort((a,b)=>new Date(b.createdAt||b.date||0)-new Date(a.createdAt||a.date||0)).map(o=><article key={o.id}><b>{o.id}</b><span>{o.items?.map(i=>i.name).join(', ')}</span><strong>{o.status||'Placed'}</strong><small>₹{o.total}</small></article>):<p>{session?.email?'No orders have been placed from this account yet.':'Sign in to view your personal order history.'}</p>}</div>
 </section>
}
