import { create } from 'zustand'
import { juices } from './data/juices'

const CART_STORAGE_KEY = 'sipzone-cart-v1'
let toastTimer

function readCart() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY) || '{}')
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {}
    return Object.fromEntries(Object.entries(saved).filter(([id, qty]) =>
      juices.some(product => product.id === id) && Number.isInteger(qty) && qty > 0
    ))
  } catch {
    return {}
  }
}

function saveCart(cart) {
  try { window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart)) } catch { /* storage may be unavailable */ }
}

export const useShop = create((set, get) => ({
  active: 0,
  cart: readCart(),
  wishlist: (() => { try { const v=JSON.parse(window.localStorage.getItem('sipzone-wishlist')||'[]'); return Array.isArray(v)?v.filter(id=>juices.some(p=>p.id===id)):[] } catch { return [] } })(),
  toggleWishlist: (id) => { const current=get().wishlist; const next=current.includes(id)?current.filter(x=>x!==id):[...current,id]; try{window.localStorage.setItem('sipzone-wishlist',JSON.stringify(next))}catch{} set({wishlist:next}) },
  toast: '',
  setActive: (active) => set({ active: ((active % juices.length) + juices.length) % juices.length }),
  add: (id, amount = 1) => {
    const product = juices.find(item => item.id === id)
    const quantity = Math.max(1, Math.floor(Number(amount) || 1))
    if (!product) return
    const cart = { ...get().cart, [id]: (get().cart[id] || 0) + quantity }
    saveCart(cart)
    set({ cart, toast: `${quantity} ${quantity === 1 ? 'can' : 'cans'} of ${product.name} added` })
    window.clearTimeout(toastTimer)
    toastTimer = window.setTimeout(() => set({ toast: '' }), 2200)
  },
  remove: (id) => {
    const current = get().cart
    if (!current[id]) return
    const cart = { ...current }
    if (cart[id] <= 1) delete cart[id]
    else cart[id] -= 1
    saveCart(cart)
    set({ cart })
  },
  removeItem: (id) => {
    const cart = { ...get().cart }
    delete cart[id]
    saveCart(cart)
    set({ cart })
  },
  setQuantity: (id, quantity) => {
    const cart = { ...get().cart }
    const next = Math.floor(Number(quantity) || 0)
    if (next <= 0) delete cart[id]
    else if (juices.some(product => product.id === id)) cart[id] = next
    saveCart(cart)
    set({ cart })
  },
  clearCart: () => {
    saveCart({})
    set({ cart: {} })
  },
  clearToast: () => set({ toast: '' })
}))

export const cartCount = cart => Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)
export const cartTotal = cart => juices.reduce((sum, product) => sum + product.price * (cart[product.id] || 0), 0)
