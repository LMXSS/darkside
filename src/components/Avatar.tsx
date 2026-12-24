import type { ReactNode } from 'react'
import type { AvatarTipo } from '../data/clan'

const V = '#e5192a' // luz
const M = '#5e0a13' // meio-tom
const E = '#260508' // corpo
const P = '#0b0102' // sombra

const Olhos = ({ y = 92 }: { y?: number }) => (
  <g fill={V}><path d={`M80 ${y}l15 4-3 5-11-2Z`} /><path d={`M120 ${y}l-15 4 3 5 11-2Z`} /></g>
)
const Cabeca = ({ cor = E }: { cor?: string }) => (
  <path d="M100 42c26 0 38 19 37 47-1 31-16 55-37 55S64 120 63 89c-1-28 11-47 37-47Z" fill={cor} />
)

const rostos: Record<AvatarTipo, ReactNode> = {
  capuz: (
    <>
      <path d="M100 22c36 8 54 42 54 82 0 26-10 48-18 58H64c-8-10-18-32-18-58 0-40 18-74 54-82Z" fill={M} />
      <path d="M100 48c22 6 34 26 34 52 0 28-14 50-34 56-20-6-34-28-34-56 0-26 12-46 34-52Z" fill={P} />
      <Olhos y={96} />
    </>
  ),
  mascara: (
    <>
      <Cabeca cor={M} />
      <path d="M68 78h64l4 30-14 26H78l-14-26Z" fill={P} />
      <circle cx="82" cy="94" r="14" fill={V} /><circle cx="118" cy="94" r="14" fill={V} />
      <path d="M74 90a9 9 0 0 1 10-6M110 90a9 9 0 0 1 10-6" stroke="#fff" strokeWidth="3" fill="none" />
      <circle cx="100" cy="134" r="19" fill={E} stroke={V} strokeWidth="3" />
      <path d="M90 128h20M88 134h24M90 140h20" stroke={V} strokeWidth="3" />
    </>
  ),
  balaclava: (
    <>
      <Cabeca cor={M} />
      <path d="M70 84c18-7 42-7 60 0v20c-18 6-42 6-60 0Z" fill={P} />
      <Olhos />
      <path d="M84 126c10 5 22 5 32 0" stroke={E} strokeWidth="4" fill="none" />
    </>
  ),
  capacete: (
    <>
      <Cabeca />
      <path d="M52 84c0-34 20-54 48-54s48 20 48 54l-6 6H58Z" fill={M} />
      <path d="M50 82h100v9H50Z" fill={V} />
      <path d="M66 92l10 46 24 10 24-10 10-46" stroke={M} strokeWidth="5" fill="none" />
      <Olhos y={101} />
    </>
  ),
  bandana: (
    <>
      <Cabeca />
      <path d="M62 82c-3-32 14-48 38-48s41 16 38 48c-24-10-52-10-76 0Z" fill={M} />
      <path d="M63 106c24 8 50 8 74 0l-6 28-31 28-31-28Z" fill={V} />
      <path d="M80 120l8 6M112 126l8-6M96 134h8M90 146l6 4M110 146l-6 4" stroke={P} strokeWidth="4" />
      <Olhos />
    </>
  ),
  bone: (
    <>
      <Cabeca />
      <path d="M60 76c0-28 16-44 40-44s40 16 40 44Z" fill={M} />
      <path d="M56 74c30-9 66-9 98 4l2 9c-36-8-68-8-100-3Z" fill={V} />
      <rect x="52" y="86" width="15" height="30" rx="6" fill={M} /><rect x="133" y="86" width="15" height="30" rx="6" fill={M} />
      <path d="M60 116c2 16 12 22 26 22" stroke={V} strokeWidth="4" fill="none" />
      <Olhos y={96} />
    </>
  ),
  noturna: (
    <>
      <Cabeca />
      <path d="M54 82c0-32 18-52 46-52s46 20 46 52Z" fill={M} />
      <path d="M92 44h16v34H92Z" fill={P} />
      <rect x="66" y="78" width="30" height="32" rx="5" fill={P} /><rect x="104" y="78" width="30" height="32" rx="5" fill={P} />
      <circle cx="81" cy="94" r="10" fill={V} /><circle cx="119" cy="94" r="10" fill={V} />
      <path d="M84 126h32" stroke={M} strokeWidth="5" />
    </>
  ),
  ushanka: (
    <>
      <Cabeca />
      <path d="M50 74c-4 26-2 50 8 64l14-6V78ZM150 74c4 26 2 50-8 64l-14-6V78Z" fill={M} />
      <path d="M56 58c4-22 22-32 44-32s40 10 44 32Z" fill={E} />
      <path d="M48 52c34-10 70-10 104 0v30c-34-8-70-8-104 0Z" fill={M} />
      <path d="M98 54v24a12 12 0 0 1 0-24Z" fill={V} /><path d="M102 55a11 11 0 0 1 0 22" stroke={V} strokeWidth="2.5" fill="none" />
      <Olhos y={94} />
      <path d="M82 122c12-5 24-5 36 0" stroke={M} strokeWidth="5" fill="none" />
    </>
  ),
}

export default function Avatar({ tipo }: { tipo: AvatarTipo }) {
  return (
    <svg viewBox="30 14 140 186" aria-hidden="true">
      <path d="M22 200c4-34 26-48 56-54h44c30 6 52 20 56 54Z" fill={E} />
      <path d="M62 150l-6 50M138 150l6 50" stroke={M} strokeWidth="9" />
      {rostos[tipo]}
    </svg>
  )
}
