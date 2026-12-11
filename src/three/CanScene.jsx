import React, { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, ContactShadows, Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { canRig } from './rig'
import { juices } from '../data/juices'
import { useShop } from '../store'

function makeLabelTexture(product) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024; canvas.height = 1024
  const ctx = canvas.getContext('2d')
  const grad = ctx.createLinearGradient(0, 0, 1024, 1024)
  grad.addColorStop(0, product.accent)
  grad.addColorStop(.48, product.deep)
  grad.addColorStop(1, product.accent)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 1024, 1024)

  // Fine radial rays and a soft centre glow make the printed label feel like a can sleeve.
  ctx.save()
  ctx.translate(512, 510)
  for (let i = 0; i < 32; i++) {
    ctx.rotate(Math.PI / 16)
    ctx.fillStyle = i % 2 ? '#ffffff12' : '#ffe5a52b'
    ctx.beginPath()
    ctx.moveTo(0, 0); ctx.lineTo(-25, -620); ctx.lineTo(25, -620); ctx.closePath()
    ctx.fill()
  }
  ctx.restore()
  const glow = ctx.createRadialGradient(512, 500, 80, 512, 500, 500)
  glow.addColorStop(0, '#fff4d33d'); glow.addColorStop(1, '#ffffff00')
  ctx.fillStyle = glow; ctx.fillRect(0, 0, 1024, 1024)

  // Brand emblem: two simple leaves above the SIPZONE wordmark.
  ctx.save()
  ctx.translate(512, 118)
  ctx.fillStyle = '#fff4d9'
  ctx.beginPath(); ctx.ellipse(-16, 0, 13, 28, -.65, 0, Math.PI * 2); ctx.fill()
  ctx.beginPath(); ctx.ellipse(16, 0, 13, 28, .65, 0, Math.PI * 2); ctx.fill()
  ctx.strokeStyle = '#fff4d9'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 5); ctx.lineTo(0, 38); ctx.stroke()
  ctx.restore()

  ctx.textAlign = 'center'
  ctx.fillStyle = '#fff5df'
  ctx.font = '900 62px Arial'
  ctx.fillText('SIPZONE', 512, 235)
  ctx.strokeStyle = '#fff1d4cc'; ctx.lineWidth = 7
  ctx.beginPath(); ctx.roundRect(100, 290, 824, 390, 95); ctx.stroke()

  const words = product.short.split(' ')
  const lines = words.length > 1 && product.short.length > 8
    ? (words.length === 2 ? words : [words.slice(0, -1).join(' '), words.at(-1)])
    : [product.short]
  const fontSize = product.short.length > 10 ? 92 : product.short.length > 7 ? 112 : 142
  ctx.font = `900 ${fontSize}px Arial`
  ctx.fillStyle = '#fff8e9'
  lines.forEach((line, i) => ctx.fillText(line, 512, lines.length === 1 ? 510 : 465 + i * 112, 780))

  ctx.font = 'italic 42px Georgia'
  ctx.fillStyle = '#fff0d5'
  ctx.fillText(product.style.toUpperCase().slice(0, 26), 512, 735, 820)
  ctx.font = '900 36px Arial'
  ctx.fillText('100% FRUIT INSPIRED', 512, 835)
  ctx.font = '700 31px Arial'
  ctx.fillText('330 ML  •  SIP CHILLED', 512, 900)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}
function CanModel(){
  const group=useRef()
  const active=useShop(s=>s.active)
  const product=juices[Math.max(0,Math.min(juices.length-1,active))]
  const label=useMemo(()=>makeLabelTexture(product),[product.id])
  useFrame((state,dt)=>{
    if(!group.current)return
    const g=canRig
    group.current.position.x=THREE.MathUtils.damp(group.current.position.x,g.x*4.8,7,dt)
    group.current.position.y=THREE.MathUtils.damp(group.current.position.y,g.y*3.4+Math.sin(state.clock.elapsedTime*1.15)*.055,7,dt)
    group.current.position.z=THREE.MathUtils.damp(group.current.position.z,g.z,7,dt)
    group.current.rotation.x=THREE.MathUtils.damp(group.current.rotation.x,g.rx+Math.sin(state.clock.elapsedTime*.7)*.035,7,dt)
    group.current.rotation.y = g.ry + state.clock.elapsedTime * .42
    group.current.rotation.z=THREE.MathUtils.damp(group.current.rotation.z,g.rz-state.pointer.x*.08,7,dt)
    const s=g.scale*(1+g.burst*.08)
    const next=THREE.MathUtils.damp(group.current.scale.x,s,7,dt);group.current.scale.setScalar(next)
  })
  return <group ref={group} position={[.7,0,0]}>
    <mesh castShadow receiveShadow><cylinderGeometry args={[.72,.72,2.45,96,1,false]}/><meshPhysicalMaterial map={label} metalness={.28} roughness={.3} clearcoat={1} clearcoatRoughness={.13}/></mesh>
    <mesh position={[0,1.23,0]}><cylinderGeometry args={[.70,.72,.12,96]}/><meshStandardMaterial color="#c9c9c5" metalness={1} roughness={.19}/></mesh>
    <mesh position={[0,-1.23,0]}><cylinderGeometry args={[.70,.72,.12,96]}/><meshStandardMaterial color="#aeb0ad" metalness={1} roughness={.22}/></mesh>
    <mesh position={[0,1.30,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.58,.035,12,96]}/><meshStandardMaterial color="#f1f0e9" metalness={1} roughness={.16}/></mesh>
    <mesh position={[0,1.305,.12]}><torusGeometry args={[.18,.025,10,48]}/><meshStandardMaterial color="#777b79" metalness={1} roughness={.2}/></mesh>
    <mesh position={[0,-1.27,0]}><cylinderGeometry args={[.65,.68,.07,96]}/><meshStandardMaterial color="#777a78" metalness={1} roughness={.25}/></mesh>
  </group>
}
function SceneContents(){
 return <>
  <ambientLight intensity={.75}/>
  <directionalLight position={[4,6,7]} intensity={2.1} castShadow/>
  <directionalLight position={[-5,2,3]} intensity={1.15} color="#ffd6ae"/>
  <pointLight position={[0,-3,4]} intensity={.8} color="#e47a45"/>
  <Float speed={1.1} rotationIntensity={.08} floatIntensity={.12}><CanModel/></Float>
  <Sparkles count={canRig.cold>.3?65:18} scale={[5,5,3]} size={2.2} speed={.25} opacity={.45} color="#fff0d6"/>
  <ContactShadows position={[0,-2.05,0]} opacity={.28} scale={5} blur={2.8} far={4}/>
  <Environment preset="studio"/>
 </>
}
export default function CanScene({view='home'}){return <div className={`three-layer ${view === 'home' ? 'three-layer-home' : ''}`} aria-hidden="true"><Canvas dpr={[1,1.65]} camera={{position:[0,0,8],fov:34}} gl={{alpha:true,antialias:true,powerPreference:'high-performance'}}><SceneContents/></Canvas></div>}
