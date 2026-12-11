import React from 'react'
import { Leaf, HeartPulse, Droplets, ShieldCheck, Sparkles, ArrowUpRight } from 'lucide-react'
import { juices } from '../data/juices'

const benefitCopy = {
  orange: ['Vitamin C source', 'Citrus flavonoids', 'Bright citrus refresh'],
  apple: ['Naturally occurring potassium', 'Apple polyphenols', 'Crisp orchard flavour'],
  mango: ['Vitamins A and C', 'Tropical fruit variety', 'Naturally sweet taste'],
  pomegranate: ['Naturally occurring polyphenols', 'Ruby fruit character', 'Sweet-tart refresh'],
  guava: ['Naturally rich in vitamin C', 'Tropical fruit variety', 'Fragrant, juicy flavour'],
  cranberry: ['Naturally occurring polyphenols', 'Distinctive tart berry taste', 'Bright berry character'],
  pineapple: ['Vitamin C source', 'Naturally occurring bromelain', 'Tropical fruit refresh'],
  'plum-prune': ['Prunes naturally contain fibre', 'Contains naturally occurring sorbitol', 'Deep-fruit flavour'],
  jamun: ['Traditional Indian fruit', 'Naturally occurring polyphenols', 'Distinctive sweet-tart taste'],
  'mixed-fruit': ['Variety of fruit flavours', 'Orchard and tropical notes', 'Colourful fruit blend'],
  'dry-fruits': ['Almond and cashew inspired', 'Date and fig notes', 'Rich, satisfying flavour'],
  'codegnan-achievers': ['Mixed-fruit variety', 'A celebratory fruit blend', 'Made for milestone moments']
}
const icons = [HeartPulse, Droplets, ShieldCheck]
const imageFor = p => `/products/${p.id}.webp`

export default function Flavours({ onShop }) {
  return <section id="benefits" className="benefits-page">
    <header className="benefits-heading">
      <span className="eyebrow">SIPZONE · FRUIT GOODNESS</span>
      <h1>Goodness in <i>every sip.</i></h1>
      <p>Explore the fruit behind every SipZone can — flavour notes and fruit facts, all in one place.</p>
    </header>
    <div className="benefits-grid">
      {juices.map((p, i) => <article className="benefit-card" key={p.id}
        style={{'--juice':p.accent,'--juice-deep':p.deep}}>
        <div className="benefit-art">
          <span className="benefit-number">{String(i+1).padStart(2,'0')} / SIPZONE</span>
          <div className="benefit-halo"/>
          <img src={imageFor(p)} alt={`${p.name} SipZone juice tin`} loading="lazy"/>
          <span className="benefit-flavour">{p.style}</span>
        </div>
        <div className="benefit-copy">
          <span className="eyebrow">FRUIT BENEFITS & NOTES</span>
          <h2>{p.name}</h2>
          <p>{p.description}</p>
          <h3 className="ingredient-heading">Ingredients</h3><div className="ingredient-chips">{p.ingredients.map(item=><span key={item}>{item}</span>)}</div><ul>{benefitCopy[p.id].map((note, n) => {
            const Icon = icons[n]
            return <li key={note}><span><Icon size={17}/></span>{note}</li>
          })}</ul>
          <button type="button" className="benefit-shop-link" onClick={onShop}>EXPLORE IN SHOP <ArrowUpRight size={16}/></button>
        </div>
      </article>)}
    </div>
    <p className="benefits-disclaimer">Fruit facts are general information about the ingredients and named fruits, not verified nutrition claims for the finished drink. Actual nutrient content depends on the recipe and serving size. Juice does not replace whole fruit or medical care.</p>
  </section>
}
