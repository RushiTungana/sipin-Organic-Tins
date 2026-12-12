import React from 'react'
import { Heart, Plus, Trash2 } from 'lucide-react'
import { juices } from '../data/juices'
import { useShop } from '../store'

export default function Wishlist(){
  const wishlist=useShop(s=>s.wishlist)
  const toggle=useShop(s=>s.toggleWishlist)
  const add=useShop(s=>s.add)
  const saved=juices.filter(p=>wishlist.includes(p.id))
  return <section id="wishlist" className="wishlist-page">
    <header className="section-heading"><span className="eyebrow">YOUR SAVED FRUIT PICKS</span><h2>THE <i>wishlist.</i></h2><p>Your favourite SipZone flavours, all in one place.</p></header>
    {!saved.length?<p className="empty-cart">No favourites yet. Tap the heart on any juice to save it here.</p>:
    <div className="product-grid">{saved.map(p=><article className="product-card" key={p.id} style={{'--juice':p.accent}}>
      <div className="product-card-top"><small>SAVED · SIPZONE</small><button className="wishlist-button is-saved" onClick={()=>toggle(p.id)} aria-label="Remove from wishlist"><Heart fill="currentColor"/></button></div>
      <div className="product-can"><img src={`/products/${p.id}.webp`} alt={`${p.name} complete can`} /></div>
      <h3>{p.name}</h3><p>{p.style}</p><div className="product-card-bottom"><b>₹{p.price}</b><span>330 ML</span></div>
      <button className="add-button" onClick={()=>add(p.id)}><Plus size={15}/> Add to cart</button>
    </article>)}</div>}
  </section>
}
