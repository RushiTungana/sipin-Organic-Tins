import { jsPDF } from 'jspdf'
import React, { useState } from 'react'
import { createPortal } from 'react-dom'
import { Plus, Minus, ShoppingBag, X, CheckCircle2, Trash2 } from 'lucide-react'
import { juices } from '../data/juices'
import { useShop, cartCount, cartTotal } from '../store'

export default function Cart({session=null}) {
  const cart = useShop(s => s.cart)
  const remove = useShop(s => s.remove)
  const add = useShop(s => s.add)
  const clearCart = useShop(s => s.clearCart)
  const removeItem = useShop(s => s.removeItem)
  const count = cartCount(cart)
  const total = cartTotal(cart)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [checkoutStep, setCheckoutStep] = useState('details')
  const [paymentMethod, setPaymentMethod] = useState('upi')
  const [customer, setCustomer] = useState(null)
  const [orderNumber, setOrderNumber] = useState('')
  const [orderAmount, setOrderAmount] = useState(0)
  const [emailDraftUrl, setEmailDraftUrl] = useState('')
  const [couponCode,setCouponCode]=useState('')
  const [appliedCoupon,setAppliedCoupon]=useState(null)
  const [couponMessage,setCouponMessage]=useState('')
  const [useCoins,setUseCoins]=useState(false)
  const [availableCoins,setAvailableCoins]=useState(0)
  const couponDiscount=appliedCoupon?(appliedCoupon.type==='buy6get3'?(()=>{const unitPrices=juices.flatMap(product=>Array.from({length:Number(cart[product.id]||0)},()=>Number(product.price))).sort((a,b)=>a-b);return unitPrices.length>=9?unitPrices.slice(0,3).reduce((a,b)=>a+b,0):0})():appliedCoupon.type==='percent'?Math.round(total*appliedCoupon.discount/100):Math.min(total,Number(appliedCoupon.discount))):0
  const coinsUsed=useCoins?Math.min(availableCoins,Math.max(0,total-couponDiscount)):0
  const payable=Math.max(0,total-couponDiscount-coinsUsed)

  const applyCoupon = (rawCode) => {
    const code=String(rawCode||'').trim().toUpperCase()
    const prior=JSON.parse(localStorage.getItem('sipzone-orders')||'[]')
    const customerOrders=prior.filter(o=>o.customer?.email?.toLowerCase()===customer?.email?.toLowerCase())
    const alreadyOrdered=customerOrders.length>0
    const custom=JSON.parse(localStorage.getItem('sipzone-coupons')||'[]').find(x=>String(x.code).toUpperCase()===code&&x.active!==false)
    const presets={
      FIRST99:{code:'FIRST99',discount:99,type:'fixed',active:true,firstOrderOnly:true},
      FLAT50:{code:'FLAT50',discount:50,type:'percent',active:true,minOrder:299},
      BUY6GET3:{code:'BUY6GET3',discount:0,type:'buy6get3',active:true,minQuantity:9}
    }
    const coupon=presets[code]||custom
    if(!coupon){setAppliedCoupon(null);setCouponMessage('Coupon not found or inactive.');return}
    if(coupon.firstOrderOnly&&alreadyOrdered){setAppliedCoupon(null);setCouponMessage('FIRST99 is valid for first-time customers only.');return}
    if(coupon.minOrder&&total<Number(coupon.minOrder)){setAppliedCoupon(null);setCouponMessage(`Minimum cart value is ₹${coupon.minOrder}.`);return}
    if(coupon.type==='buy6get3'&&count<9){setAppliedCoupon(null);setCouponMessage('Add 9 cans total (6 paid + 3 free) to use BUY6GET3.');return}
    if(coupon.expiresAt&&new Date(coupon.expiresAt)<new Date()){setAppliedCoupon(null);setCouponMessage('This coupon has expired.');return}
    if(coupon.usageLimit&&Number(coupon.usedCount||0)>=Number(coupon.usageLimit)){setAppliedCoupon(null);setCouponMessage('This coupon has reached its usage limit.');return}
    setAppliedCoupon(coupon);setCouponMessage(`${code} applied. Only one coupon can be used per order.`)
  }

  const submitOrder = (event) => {
    event.preventDefault()
    if (!count) return
    const form = new FormData(event.currentTarget)
    setCustomer({
      name: form.get('name'),
      email: form.get('email'),
      phone: form.get('phone'),
      address: form.get('address')
    })
    try{const wallets=JSON.parse(localStorage.getItem('sipzone-wallets')||'{}');setAvailableCoins(Number(wallets[String(form.get('email')).toLowerCase()]?.points||0))}catch{setAvailableCoins(0)}
    setCheckoutStep('payment')
  }

  const confirmDemoPayment = () => {
    if (!count) return
    const id = `SZ-${Date.now().toString().slice(-7)}`
    setOrderNumber(id)
    setOrderAmount(payable)
    const items = juices.filter(product => cart[product.id]).map(product => ({name:product.name,quantity:cart[product.id],price:product.price}))
    const order = {id, customer, items, total:payable, subtotal:total,couponCode:appliedCoupon?.code||'',couponDiscount,coinsUsed,paymentMethod,status:'Placed',rewardCredited:true,createdAt:new Date().toISOString(),date:new Date().toISOString()}
    try { const previous=JSON.parse(localStorage.getItem('sipzone-orders')||'[]'); localStorage.setItem('sipzone-orders',JSON.stringify([order,...previous])); const notices=JSON.parse(localStorage.getItem('sipzone-notifications')||'[]'); notices.unshift({id:`n-${id}`,email:customer?.email,title:'Order placed',message:`Your order ${id} has been placed.`,date:new Date().toLocaleString(),read:false});localStorage.setItem('sipzone-notifications',JSON.stringify(notices));{const wallets=JSON.parse(localStorage.getItem('sipzone-wallets')||'{}'),key=String(customer?.email||'').toLowerCase(),w=wallets[key]||{points:0,balance:0};wallets[key]={...w,points:Math.max(0,(w.points||0)-coinsUsed)+10,balance:Math.max(0,(w.balance||0)-coinsUsed)+10};localStorage.setItem('sipzone-wallets',JSON.stringify(wallets));notices.unshift({id:`coins-${id}`,email:key,title:'10 Sipin Smile Coins earned',message:`You earned 10 coins for order ${id}.`,date:new Date().toLocaleString(),read:false});localStorage.setItem('sipzone-notifications',JSON.stringify(notices))} } catch {}
    const mailBody = `Order ID: ${id}%0D%0ACustomer: ${customer?.name}%0D%0APhone: ${customer?.phone}%0D%0AAddress: ${customer?.address}%0D%0APayment: ${paymentMethod}%0D%0AItems: ${items.map(i=>`${i.name} x ${i.quantity} - Rs.${i.price*i.quantity}`).join('; ')}%0D%0ACoupon: ${appliedCoupon?.code||'None'}%0D%0ACoins used: ${coinsUsed}%0D%0ATotal: Rs.${payable}`
    setEmailDraftUrl(`mailto:rushitungana7@gmail.com?subject=SipZone%20Order%20${id}&body=${mailBody}`)
    clearCart()
    setOrderPlaced(true)
    setCheckoutStep('success')
  }

  const downloadInvoice = () => {
    const doc = new jsPDF()
    doc.setFillColor(191, 69, 48); doc.rect(0,0,210,34,'F')
    doc.setTextColor(255,248,232); doc.setFontSize(23); doc.text('SIPZONE',16,22)
    doc.setTextColor(38,31,27); doc.setFontSize(18); doc.text('ORDER INVOICE',16,50)
    doc.setFontSize(10); doc.text(`Invoice / Order ID: ${orderNumber}`,16,61)
    doc.text(`Date: ${new Date().toLocaleString('en-IN')}`,16,68)
    doc.text(`Customer: ${customer?.name||'Customer'}`,16,78)
    doc.text(`Email: ${customer?.email||'-'}`,16,85)
    doc.text(`Phone: ${customer?.phone||'-'}`,16,92)
    doc.text(`Delivery address: ${customer?.address||'-'}`,16,99,{maxWidth:175})
    let y=119; doc.setFontSize(11); doc.text('Item',16,y);doc.text('Qty',130,y);doc.text('Unit',151,y);doc.text('Amount',180,y)
    y+=7; doc.line(16,y,194,y); y+=8
    const savedOrder=JSON.parse(localStorage.getItem('sipzone-orders')||'[]').find(o=>o.id===orderNumber)
    ;(savedOrder?.items||[]).forEach(item=>{doc.text(item.name,16,y);doc.text(String(item.quantity),130,y);doc.text(`Rs.${item.price}`,151,y);doc.text(`Rs.${item.price*item.quantity}`,180,y);y+=8})
    doc.line(16,y,194,y);y+=12;doc.setFontSize(14);doc.text(`TOTAL: Rs.${orderAmount}`,16,y)
    doc.setFontSize(9);doc.text(`Payment: ${paymentMethod} (demo payment)`,16,y+10)
    doc.text('SipZone · JNTU Hyderabad · rushitungana7@gmail.com',16,280)
    doc.save(`SipZone-Invoice-${orderNumber}.pdf`)
  }

  const closeCheckout = () => {
    setCheckoutOpen(false)
    setOrderPlaced(false)
    setCheckoutStep('details')
    setCustomer(null)
  }

  return <section id="cart" className="cart-section juice-cart">
    <div><span className="eyebrow">YOUR FRUIT PICKS</span><h2>THE <i>cart.</i></h2></div>
    {count === 0
      ? <p className="empty-cart">Your cart is empty. Pick a fruit favourite from the SipZone range.</p>
      : <>
        <div className="cart-lines">{juices.filter(product => cart[product.id]).map(product =>
          <div className="cart-line" key={product.id}>
            <span className="cart-swatch" style={{background:product.accent}}/>
            <div className="cart-product-info"><b>{product.name}</b><small>{product.style} · ₹{product.price}</small></div>
            <div className="cart-qty">
              <button type="button" aria-label={`Remove one ${product.name}`} onClick={() => remove(product.id)}><Minus size={14}/></button>
              <b>{cart[product.id]}</b>
              <button type="button" aria-label={`Add one ${product.name}`} onClick={() => add(product.id)}><Plus size={14}/></button>
            </div>
            <strong>₹{product.price * cart[product.id]}</strong>
            <button type="button" className="cart-remove-line" aria-label={`Remove ${product.name} from cart`} onClick={() => removeItem(product.id)}><Trash2 size={15}/></button>
          </div>)}
        </div>
        <div className="cart-total"><span>{count} cans</span><b>₹{total}</b></div>
        <div className="cart-actions">
          <button type="button" className="clear-cart" onClick={clearCart}>CLEAR CART</button>
          <button type="button" className="add-button checkout-demo" onClick={() => {setOrderPlaced(false);setCheckoutStep('details');setCheckoutOpen(true)}}>CONTINUE TO CHECKOUT <ShoppingBag size={16}/></button>
        </div>
      </>}

    {(checkoutOpen || orderPlaced) && createPortal(<div className="checkout-overlay" role="presentation" onMouseDown={e => {if(e.target === e.currentTarget && !orderPlaced)closeCheckout()}}>
      <div className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
        <button type="button" className="checkout-close" onClick={closeCheckout} aria-label="Close checkout"><X/></button>
        {orderPlaced
          ? <div className="checkout-success"><CheckCircle2 size={52}/><span className="eyebrow">PAYMENT SIMULATED · ORDER CONFIRMED</span><h3>Fresh choice!</h3><p>Thanks {customer?.name || 'for choosing SipZone'}. Your demo order <b>{orderNumber}</b> is confirmed for ₹{orderAmount}. No real payment was collected.</p><p><a href={emailDraftUrl}>Email order details to SipZone</a></p><button type="button" className="add-button" onClick={downloadInvoice}>DOWNLOAD INVOICE PDF ↓</button><button type="button" className="add-button" onClick={closeCheckout}>BACK TO SIPZONE</button></div>
          : <>
            <span className="eyebrow">{checkoutStep === 'details' ? 'STEP 01 / DELIVERY' : 'STEP 02 / PAYMENT'}</span>
            <h3 id="checkout-title">{checkoutStep === 'details' ? <>Checkout <i>details.</i></> : <>Choose <i>payment.</i></>}</h3>
            <div className="checkout-summary"><span>{count} cans · {checkoutStep === 'details' ? 'Order total' : 'Amount due'}</span><b>₹{checkoutStep==='payment'?payable:total}</b></div>
            {checkoutStep === 'details' ? <form className="checkout-form" onSubmit={submitOrder}>
              <label>Full name<input name="name" autoComplete="name" defaultValue={session?.name||''} placeholder="Your name" required/></label>
              <label>Email address<input name="email" type="email" autoComplete="email" defaultValue={session?.email||''} placeholder="you@example.com" required/></label>
              <label>Phone number<input name="phone" type="tel" autoComplete="tel" pattern="[0-9+() -]{10,16}" placeholder="+91 ..." required/></label>
              <label>Delivery address<textarea name="address" rows="3" placeholder="House / street / city / PIN" required/></label>
              <button type="submit" className="add-button">CONTINUE TO PAYMENT · ₹{payable}</button>
            </form> : <div className="demo-payment">
              <div className="checkout-perks"><b>Available SipZone offers · Apply one coupon only</b><div className="checkout-offer-list"><button type="button" onClick={()=>{setCouponCode('FIRST99');applyCoupon('FIRST99')}}>FIRST99 · ₹99 OFF <small>First order only</small></button><button type="button" onClick={()=>{setCouponCode('FLAT50');applyCoupon('FLAT50')}}>FLAT50 · 50% OFF <small>Minimum cart ₹299</small></button><button type="button" onClick={()=>{setCouponCode('BUY6GET3');applyCoupon('BUY6GET3')}}>BUY6GET3 · 3 FREE <small>Buy 6 eligible cans, get 3 lowest-priced free</small></button>{JSON.parse(localStorage.getItem('sipzone-coupons')||'[]').filter(c=>c.active!==false&&!['FIRST99','FLAT50','BUY6GET3'].includes(String(c.code).toUpperCase())).map(c=><button type="button" key={c.id||c.code} onClick={()=>{setCouponCode(String(c.code).toUpperCase());applyCoupon(String(c.code).toUpperCase())}}>{c.code} · {c.discount}{c.type==='percent'?'%':'₹'} OFF</button>)}</div><label>Coupon code <input value={couponCode} onChange={e=>setCouponCode(e.target.value.toUpperCase())} placeholder="Enter coupon code"/></label><button type="button" onClick={()=>applyCoupon(couponCode)}>Apply coupon</button>{appliedCoupon&&<button type="button" className="coupon-remove" onClick={()=>{setAppliedCoupon(null);setCouponMessage('Coupon removed.')}}>Remove applied coupon</button>}<small>{couponMessage}</small><label className="coin-apply"><input type="checkbox" checked={useCoins} onChange={e=>setUseCoins(e.target.checked)} disabled={!availableCoins}/> Use Sipin Smile Coins ({availableCoins} available · 1 coin = ₹1)</label><div className="checkout-breakdown"><span>Subtotal ₹{total}</span><span>Coupon −₹{couponDiscount}</span><span>Coins −₹{coinsUsed}</span><b>Payable ₹{payable}</b></div></div>
              <div className="payment-customer"><b>Delivering to {customer?.name}</b><span>{customer?.address}</span><small>{customer?.phone} · {customer?.email}</small></div>
              {[['gpay','Google Pay'],['phonepe','PhonePe'],['paytm','Paytm'],['credit','Credit Card'],['debit','Debit Card'],['cod','Cash on Delivery']].map(([value,label])=><label key={value} className={`payment-option ${paymentMethod === value ? 'selected' : ''}`}><input type="radio" name="payment" value={value} checked={paymentMethod === value} onChange={() => setPaymentMethod(value)}/><span><b>{label}</b><small>{value==='cod'?'Demo cash-on-delivery selection':'Demo payment selection · no redirection'}</small></span><strong>{value==='credit' || value==='debit' ? 'CARD' : value.toUpperCase()}</strong></label>)}
              <button type="button" className="add-button payment-confirm" onClick={confirmDemoPayment}>{paymentMethod==='cod'?'CONFIRM ORDER':'PAY NOW (DEMO)'} · ₹{payable}</button>
              <button type="button" className="checkout-back" onClick={() => setCheckoutStep('details')}>← Back to delivery details</button>
            </div>}
            <small className="checkout-disclaimer">Demo checkout only. No card or bank details are requested, no real payment is processed and no delivery service is connected.</small>
          </>}
      </div>
    </div>, document.body)}
  </section>
}
