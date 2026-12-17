import { useState } from 'react'
import { church } from '../data/site'
import { Mix, Section, waLink } from './ui'

const field =
  'mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder:text-white/40 focus:border-accent-400 focus:outline-none'

export default function Prayer() {
  const [name, setName] = useState('')
  const [request, setRequest] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const text = `Olá! Meu nome é ${name.trim()}.\nPedido de oração: ${request.trim()}`
    window.open(waLink(church.whatsapp, text), '_blank', 'noopener')
  }

  return (
    <Section
      id="oracao"
      eyebrow="Pedido de oração"
      title={<>Podemos <Mix>orar</Mix> por você?</>}
      subtitle="Conte o que está no seu coração. Sua mensagem será enviada por WhatsApp à nossa equipe de oração."
      tone="dark"
    >
      <form onSubmit={submit} className="max-w-xl space-y-5">
        <label className="block text-sm font-semibold">
          Seu nome
          <input className={field} value={name} onChange={(e) => setName(e.target.value)} required maxLength={80} placeholder="Como podemos te chamar?" />
        </label>
        <label className="block text-sm font-semibold">
          Pedido de oração
          <textarea className={field} rows={5} value={request} onChange={(e) => setRequest(e.target.value)} required maxLength={800} placeholder="Escreva aqui seu pedido" />
        </label>
        <button type="submit" className="rounded-full bg-accent-400 px-7 py-3 text-sm font-bold text-brand-900 transition hover:bg-accent-500">
          Enviar pelo WhatsApp
        </button>
      </form>
    </Section>
  )
}
