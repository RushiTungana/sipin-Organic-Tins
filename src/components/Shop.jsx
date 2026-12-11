import React, { useMemo, useState } from 'react'
import { Plus, Sparkles, RotateCcw, Heart } from 'lucide-react'
import { juices } from '../data/juices'
import { useShop } from '../store'

const productImage = (product) => `/products/${product.id}.webp`

export function Range() {
  const add = useShop(s => s.add)
  const setActive = useShop(s => s.setActive)
  const wishlist = useShop(s => s.wishlist)
  const toggleWishlist = useShop(s => s.toggleWishlist)
  const [opened, setOpened] = useState('')
  const [custom, setCustom] = useState({})
  return <section id="shop" className="range-section juice-range">
    <div className="section-heading">
      <span className="eyebrow">06 / THE SIPZONE JUICE BAR</span>
      <h2>THE <i>line-up.</i></h2>
      <p>12 fruit-forward cans. Find your favourite flavour.</p>
    </div>
    <div className="product-grid">
      {juices.map((product, i) =>
        <article className={`product-card juice-product-card ${opened === product.id ? 'is-open' : ''}`}
          style={{'--juice': product.accent, '--juice-deep': product.deep}} key={product.id}
          onClick={() => {setOpened(opened === product.id ? '' : product.id);setActive(i)}}>
          <div className="product-card-top"><small>{String(i+1).padStart(2,'0')} / SIPZONE</small>
            <div className="product-actions">
              <button type="button" className={`wishlist-button ${wishlist.includes(product.id)?'is-saved':''}`} aria-label={`${wishlist.includes(product.id)?'Remove':'Add'} ${product.name} ${wishlist.includes(product.id)?'from':'to'} wishlist`} onClick={e=>{e.stopPropagation();toggleWishlist(product.id)}}><Heart fill={wishlist.includes(product.id)?'currentColor':'none'}/></button>
              <button type="button" className="product-plus" aria-label={`Add ${product.name} to cart`} onClick={e => {e.stopPropagation();add(product.id)}}><Plus/></button>
            </div>
          </div>
          <div className="product-can juice-product-image">
            <img src={productImage(product)} alt={`${product.name} SipZone juice can`} loading="lazy"/>
          </div>
          <h3>{product.name}</h3>
          <p>{product.style}</p>
          {opened === product.id && <div className="product-details">
            <span>330 ML · SERVE {product.temp}</span>
            <p>{product.description}</p>
            <div className="juice-custom-options" onClick={e=>e.stopPropagation()}>
              <label><input type="checkbox" checked={!!custom[product.id]?.noSugar} onChange={e=>setCustom(v=>({...v,[product.id]:{...v[product.id],noSugar:e.target.checked}}))}/> Without added sugar</label>
              <label><input type="checkbox" checked={!!custom[product.id]?.noIce} onChange={e=>setCustom(v=>({...v,[product.id]:{...v[product.id],noIce:e.target.checked}}))}/> Without ice</label>
              {['Berries','Dry fruits','Ice cream','Extra fruit'].map((name,i)=><label key={name}><input type="checkbox" checked={!!custom[product.id]?.[name]} onChange={e=>setCustom(v=>({...v,[product.id]:{...v[product.id],[name]:e.target.checked}}))}/>{name} (+₹{[15,20,25,15][i]})</label>)}
            </div>
            <button type="button" onClick={e => {e.stopPropagation();add(product.id)}}>Add to cart · ₹{product.price}</button>
          </div>}
          <div className="product-card-bottom"><b>₹{product.price}</b><span>330 ML</span></div>
        </article>
      )}
    </div>
  </section>
}

export function SixPack() {
  const add = useShop(s => s.add)
  const [pack, setPack] = useState([])
  const total = useMemo(() => pack.reduce((sum, id) => sum + juices.find(p => p.id === id).price, 0), [pack])
  const discounted = Math.round(total * .88)
  const addCan = id => { if (pack.length < 6) setPack(current => [...current, id]) }
  const remove = index => setPack(current => current.filter((_, i) => i !== index))
  const fillOneEach = () => setPack(juices.slice(0, 6).map(p => p.id))
  const empty = () => setPack([])
  const checkout = () => {
    if (pack.length !== 6) return
    const counts = pack.reduce((result, id) => {result[id] = (result[id] || 0) + 1;return result}, {})
    Object.entries(counts).forEach(([id, amount]) => add(id, amount))
    setPack([])
  }
  return <section className="sixpack-section juice-sixpack">
    <div className="sixpack-panel">
      <div className="sixpack-copy">
        <span className="eyebrow">CAN'T PICK JUST ONE?</span>
        <h2>BUILD YOUR<br/><i>FRUIT SIX.</i></h2>
        <p>Pick any six cans. Mix your favourite fruits.</p>
        <div className="pack-actions">
          <button type="button" onClick={fillOneEach}><Sparkles size={15}/> FIRST SIX</button>
          <button type="button" onClick={empty}><RotateCcw size={15}/> EMPTY IT</button>
        </div>
        <div className="pack-picker">{juices.map(product =>
          <button type="button" key={product.id} onClick={() => addCan(product.id)} disabled={pack.length === 6} style={{'--juice':product.accent}}>
            <span className="picker-dot"/><span>{product.name}</span><Plus size={15}/>
          </button>)}</div>
      </div>
      <div className="carrier-wrap">
        <div className="carrier">
          <div className="carrier-handle"/>
          <div className="carrier-title">THE SIPZONE SIX</div>
          <div className="carrier-slots">{Array.from({length:6},(_,i) =>
            <button type="button" key={i} className={`carrier-slot ${pack[i] ? 'filled' : ''}`} onClick={() => remove(i)} aria-label={pack[i] ? `Remove ${juices.find(p=>p.id===pack[i]).name}` : 'Empty six-pack slot'}>
              {pack[i] ? <span style={{background:juices.find(p=>p.id===pack[i]).accent}}>{juices.find(p=>p.id===pack[i]).short.slice(0,3)}</span> : <small>+</small>}
            </button>)}
          </div>
          <div className="carrier-bottom">FRUIT FIRST · 330 ML</div>
        </div>
        <div className="pack-count">{pack.length} <small>/ 6 CANS</small></div>
        <div className="pack-price">{pack.length === 6 ? <><del>₹{total}</del> ₹{discounted}</> : 'Pick 6 cans'}</div>
        <button type="button" className="pack-checkout" disabled={pack.length !== 6} onClick={checkout}>{pack.length === 6 ? 'ADD SIX-PACK TO CART →' : `PICK ${6-pack.length} MORE →`}</button>
        <small className="saving-note">{pack.length === 6 ? '12% MIX-PACK SAVING · NICE PICK' : 'BUILD YOUR OWN MIXED SIX'}</small>
      </div>
    </div>
  </section>
}
