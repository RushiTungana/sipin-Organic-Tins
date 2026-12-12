import React,{useMemo,useState} from 'react'
import {Search} from 'lucide-react'
const stages=['Placed','Packed','Shipped','Out for Delivery','Delivered']
const readOrders=()=>{try{const v=JSON.parse(localStorage.getItem('sipzone-orders')||'[]');return Array.isArray(v)?v:[]}catch{return []}}
export default function TrackOrder({session}){
 const [id,setId]=useState(''),[order,setOrder]=useState(null),[message,setMessage]=useState('')
 const isAdmin=session?.role==='admin'
 const allOrders=useMemo(()=>readOrders(),[session])
 const visibleOrders=useMemo(()=>isAdmin?allOrders:session?.email?allOrders.filter(o=>String(o.customer?.email||'').toLowerCase()===session.email.toLowerCase()):[],[allOrders,session,isAdmin])
 const search=()=>{const key=id.trim().toLowerCase();if(!key){setOrder(null);setMessage('Enter your order ID to continue.');return}const found=allOrders.find(o=>String(o.id||'').toLowerCase()===key);setOrder(found||null);setMessage(found?'':`No order found for ${id.trim()} in this browser.`)}
 return <section id="track-order" className="track-page"><span className="eyebrow">SIPZONE · ORDER UPDATES</span><h2>Track your <i>order.</i></h2><p>Enter the Order ID shown after your demo checkout on this browser.</p>
 <div className="track-search"><input value={id} onChange={e=>setId(e.target.value)} onKeyDown={e=>e.key==='Enter'&&search()} placeholder="Example: SZ-1234567"/><button onClick={search}><Search size={16}/> Track</button></div>
 {message&&<p className="track-message" role="status">{message}</p>}
 {order&&<div className="track-result"><h3>Order {order.id}</h3><p>{order.items?.map(i=>`${i.name} × ${i.quantity}`).join(' · ')}</p><b>₹{order.total}</b><div className="track-steps">{stages.map((stage,i)=><div className={`track-step ${i<=Math.max(0,stages.indexOf(order.status||'Placed'))?'done':''}`} key={stage}><span>{i+1}</span><b>{stage}</b></div>)}</div><small>Customer: {order.customer?.email||'Guest'} · Payment: {order.paymentMethod} · Browser demo order</small></div>}
 <div className="track-history"><h3>Previous order history</h3>{visibleOrders.length?visibleOrders.slice().sort((a,b)=>new Date(b.createdAt||b.date||0)-new Date(a.createdAt||a.date||0)).map(o=><article key={o.id}><b>{o.id}</b><span>{o.items?.map(i=>i.name).join(', ')}</span><strong>{o.status||'Placed'}</strong><small>₹{o.total}</small><button type="button" onClick={()=>{setId(o.id);setOrder(o);setMessage('')}}>View</button></article>):<p>{session?.email?'No orders have been placed from this account in this browser yet.':'Sign in to view your personal order history.'}</p>}</div>
 </section>
}
