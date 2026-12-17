import { useState } from 'react'
import { giving } from '../data/site'
import { Mix, Section } from './ui'

export default function Giving() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(giving.pixKey)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard indisponível */
    }
  }
  return (
    <Section
      id="ofertas"
      eyebrow="Dízimos e ofertas"
      title={<>Generosidade que <Mix>transforma</Mix> vidas.</>}
      subtitle="“Cada um dê conforme determinou em seu coração, não com pesar ou por obrigação, pois Deus ama quem dá com alegria.” — 2 Coríntios 9:7"
    >
      <div className="max-w-xl rounded-3xl border border-brand-900/10 bg-brand-50 p-7 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-wider text-accent-500">PIX</p>
        <p className="mt-2 break-all text-2xl font-extrabold">{giving.pixKey}</p>
        <p className="mt-1 text-brand-900/60">{giving.pixHolder}</p>
        {giving.bank && <p className="mt-4 text-sm text-brand-900/70">{giving.bank}</p>}
        <button
          onClick={copy}
          className="mt-6 rounded-full bg-brand-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-700"
        >
          {copied ? 'Chave copiada!' : 'Copiar chave PIX'}
        </button>
      </div>
    </Section>
  )
}
