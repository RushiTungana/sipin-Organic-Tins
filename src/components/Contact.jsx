import React, { useState } from 'react'
import Feedback from './Feedback'
import { ArrowUpRight, ArrowUp, Mail, Phone, MapPin, Github, Linkedin, Instagram } from 'lucide-react'

export default function Contact({ showReviews = true, session = null }) {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)
  const [joinMessage, setJoinMessage] = useState('Project demo sign-up · saved in this browser only; no email is sent.')
  const joinList = (event) => {
    event.preventDefault()
    const address = email.trim().toLowerCase()
    if (!address) return
    try {
      const saved = JSON.parse(window.localStorage.getItem('sipzone-newsletter-emails') || '[]')
      if (saved.includes(address)) {
        setJoinMessage('This email is already on the SipZone list on this browser.')
        setJoined(true)
        return
      }
      window.localStorage.setItem('sipzone-newsletter-emails', JSON.stringify([...saved, address]))
      setJoined(true)
      setEmail('')
      setJoinMessage('You’re on the SipZone list! Your email is saved in this browser.')
    } catch {
      setJoinMessage('Unable to save this email in the browser. Please try again.')
    }
  }
  return <>{showReviews && <Feedback session={session}/>}<footer id="footer" className="site-footer juice-footer">
    <div className="footer-rainbow"/>
    <div className="footer-top">
      <div>
        <span className="eyebrow">FRESH DROPS, FIRST</span>
        <h2>Stay in the<br/><i>fresh loop.</i></h2>
        <form onSubmit={joinList}>
          <input type="email" placeholder="Your email address" value={email} onChange={e => { setEmail(e.target.value); setJoined(false) }} required/>
          <button type="submit">{joined ? 'JOINED ✓' : 'JOIN →'}</button>
        </form>
        <small aria-live="polite">{joinMessage}</small>
      </div>
      <div className="footer-info sipzone-contact">
        <div>
          <b><MapPin size={13}/> LOCATION</b>
          <p>JNTU Hyderabad<br/>Beside Codegnan, 5th campus<br/>Hyderabad, Telangana</p>
          <a href="https://www.google.com/maps/search/?api=1&query=JNTU+Hyderabad" target="_blank" rel="noreferrer">VIEW LOCATION <ArrowUpRight size={13}/></a>
        </div>
        <div>
          <b>CONTACT</b>
          <p><a href="mailto:rushitungana7@gmail.com"><Mail size={13}/> rushitungana7@gmail.com</a><br/><a href="mailto:support@sipin.in"><Mail size={13}/> support@sipin.in</a><br/>
          <a href="tel:+917702374960"><Phone size={13}/> +91 7702374960</a></p>
        </div>
        <div className="social-links">
          <b>CONNECT</b>
          <p><a href="https://www.linkedin.com/in/rushi-tungana" target="_blank" rel="noreferrer"><Linkedin size={14}/> LinkedIn</a><br/>
          <a href="https://github.com/RushiTungana" target="_blank" rel="noreferrer"><Github size={14}/> GitHub</a><br/>
          <a href="https://instagram.com/rishi__devarakonda" target="_blank" rel="noreferrer"><Instagram size={14}/> Instagram</a></p>
        </div>
        <div>
          <b>PROJECT CREDITS</b>
          <p>Created by Rushi Tungana<br/>Under the guidance of<br/>Urekha Mam</p>
        </div>
      </div>
    </div>
    <div className="footer-wordmark">SIPZONE</div>
    <div className="footer-bottom">
      <span>© 2026 @RushiTungana · SIPZONE</span>
      <span>FRUIT JUICE CONCEPT PROJECT</span>
      <button type="button" onClick={() => window.scrollTo({top:0,behavior:'smooth'})}>BACK TO THE TOP <ArrowUp size={13}/></button>
    </div>
  </footer></>
}
