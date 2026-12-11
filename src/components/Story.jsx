import React from 'react'
import { juices } from '../data/juices'
import { useShop } from '../store'

export function DiveSection() {
  const product = juices[useShop(s => s.active)]
  return <section id="dive" className="story-section dive-section juice-dive">
    <div className="story-orbit orbit-one"/><div className="story-orbit orbit-two"/>
    <div className="story-inner">
      <span className="eyebrow">01 / FRUIT FIRST</span>
      <h2>SIP<span>in.</span></h2>
      <p>Bright fruit. Big flavour. Good energy.</p>
      <p className="story-small">Meet {product.name}: a fruit-inspired favourite with a flavour story all its own.</p>
      <div className="fruit-collision" aria-hidden="true"><span>🍊</span><span>🥭</span><span>🍎</span><span>🍍</span><span>🍇</span><span>🍒</span><div className="fruit-splash">{Array.from({length:16},(_,i)=><i key={i}/>)}</div></div><div className="bubble-field">{Array.from({length:18},(_,i)=><i key={i}/>)}</div>
    </div>
    <span className="scroll-hint">KEEP GOING, THERE'S MORE ↓</span>
  </section>
}
export function ReadSection() {
  const product = juices[useShop(s => s.active)]
  return <section id="about" className="story-section read-section juice-read">
    <div className="read-light"/>
    <div className="read-content">
      <span className="eyebrow">02 / GET TO KNOW YOUR JUICE</span>
      <h2>FRUIT<br/>FORWARD.</h2>
      <p>{product.description}</p>
      <div className="read-specs"><span>FRUIT <b>{product.fruit}</b></span><span>STYLE <b>{product.style}</b></span><span>SERVE <b>{product.temp}</b></span></div>
      <small>MADE FOR YOUR EVERYDAY REFRESH</small>
    </div>
  </section>
}
export function FlavourSection() {
  const product = juices[useShop(s => s.active)]
  return <section id="flavour" className="story-section flavour-section juice-flavour">
    <span className="eyebrow">03 / FOLLOW YOUR TASTE</span>
    <h2>FLAVOUR</h2>
    <div className="flavour-grid">{product.notes.map(([title, copy], i) =>
      <article className={`flavour-note note-${i+1}`} key={title}><span>0{i+1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    <div className="flavour-footer">YOUR PICK <b>{product.name.toUpperCase()}</b></div>
  </section>
}
export function ColdSection() {
  const product = juices[useShop(s => s.active)]
  return <section className="story-section cold-section juice-cold">
    <div className="cold-marquee">POUR ✦ SIP ✦ SMILE ✦ FRUIT FIRST ✦</div>
    <span className="eyebrow">04 / KEEP IT COOL</span>
    <div className="temperature">{product.temp}</div>
    <h2>SERVED<br/><i>chilled.</i></h2>
    <p>Give your favourite fruit a cool moment. Best enjoyed chilled, straight from the can.</p>
    
  </section>
}
export function PourSection() {
 const product=juices[useShop(s=>s.active)]
 return <section className="story-section pour-section juice-pour">
  <span className="eyebrow">05 / THE PERFECT POUR</span>
  <div className="pour-layout">
   <div><h2>Pour it like<br/><i>you mean it.</i></h2>
    <ol><li><b>01</b> Chill your favourite can</li><li><b>02</b> Tilt the can over your glass</li><li><b>03</b> Watch the fruit pour, sip and enjoy</li></ol>
   </div>
   <div className="pour-illustration fruit-motion" aria-label="Floating organic fruit animation">
    <div className="fruit-orbit fruit-orbit-one"/><div className="fruit-orbit fruit-orbit-two"/>
    {['🍊','🍎','🥭','🍍','🍇','🍒','🍐','🫐'].map((fruit,i)=><span className={`floating-fruit fruit-${i+1}`} key={fruit+i}>{fruit}</span>)}
    <div className="fruit-motion-caption">REAL FRUIT · ORGANIC INSPIRATION</div>
   </div>
  </div>
  <span className="pour-caption">A LITTLE POUR. A LOT OF FRUIT.</span>
 </section>
}
