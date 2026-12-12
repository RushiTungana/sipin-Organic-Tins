import React, { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, ShoppingCart } from 'lucide-react'
import { gsap } from 'gsap'
import { juices } from '../data/juices'
import { useShop } from '../store'
import CanScene from '../three/CanScene'

export default function Hero() {
  const active = useShop(s => s.active)
  const setActive = useShop(s => s.setActive)
  const add = useShop(s => s.add)
  const product = juices[active]
  const heroRef = useRef(null)

  // The hero cycles continuously; manual pagination resets the timer naturally.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      const shop = useShop.getState()
      shop.setActive(shop.active + 1)
    }, 4200)
    return () => window.clearInterval(timer)
  }, [active])

  // Cinematic, coordinated transitions whenever the featured fruit changes.
  useEffect(() => {
    if (!heroRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-word, .hero-copy, .hero-fruit-orbit, .hero-pager',
        { autoAlpha: 0, y: 22, filter: 'blur(7px)' },
        { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: .72, stagger: .07, ease: 'power3.out', clearProps: 'filter' }
      )
      gsap.fromTo('.hero-brush', { scaleX: .82, opacity: .35 }, { scaleX: 1, opacity: .88, duration: .9, ease: 'power3.out' })
    }, heroRef)
    return () => ctx.revert()
  }, [active])

  return <section ref={heroRef} id="top" className="hero-section juice-hero" style={{'--juice': product.accent, '--juice-deep': product.deep}}>
    <div className="hero-glow"/>
    <CanScene view="home"/>
    <div className="hero-brush"/>
    <div className={`hero-word ${product.short.length > 8 ? 'hero-word-long' : ''}`} key={product.id}>{product.short}</div>
    <div className="hero-fruit-orbit" aria-hidden="true"><span>{product.fruit}</span><i>✦</i><i>✦</i><i>✦</i></div>
    <button type="button" className="hero-arrow arrow-left" onClick={() => setActive(active - 1)} aria-label="Previous flavour"><ArrowLeft size={23}/></button>
    <button type="button" className="hero-arrow arrow-right" onClick={() => setActive(active + 1)} aria-label="Next flavour"><ArrowRight size={23}/></button>

    <div className="hero-brand-stamp" aria-live="polite"><b>SIPZONE</b><span>{product.name}</span></div>
    <div className="hero-copy">
      <div className="hero-kicker"><span>{String(active + 1).padStart(2, '0')}</span><em>{product.style}</em></div>
      <p>{product.description}</p>
      <small>FRUIT-INSPIRED · 330 ML · SERVE CHILLED</small>
    </div>

    <div className="hero-pager" aria-live="polite">
      <div className="pager-dots">{juices.map((item, i) =>
        <button type="button" aria-label={`Show ${item.name}`} key={item.id}
          className={i === active ? 'active' : ''} onClick={() => setActive(i)}/>
      )}</div>
      <small>{String(active + 1).padStart(2, '0')} / {String(juices.length).padStart(2, '0')}</small>
    </div>

    <div className="hero-buy">
      <strong>₹{product.price}</strong>
      <button type="button" className="add-button" onClick={() => add(product.id)}>ADD TO CART <ShoppingCart size={16}/></button>
    </div>
    <div className="hero-bottom-note">SIP SOMETHING BRIGHT · SIPZONE FRUIT JUICES</div>
  </section>
}
