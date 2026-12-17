import { church } from '../data/site'
import { Button, Mix, Section, waLink } from './ui'

export default function Contact() {
  const map = `https://www.google.com/maps?q=${encodeURIComponent(church.mapsQuery)}&output=embed`
  const route = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(church.mapsQuery)}`
  return (
    <Section id="contato" eyebrow="Contato" title={<>Venha nos <Mix>visitar</Mix>.</>}>
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-accent-500">Endereço</p>
            <p className="mt-1 text-lg font-semibold">{church.address}</p>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-accent-500">WhatsApp</p>
            <p className="mt-1 text-lg font-semibold">{church.whatsappLabel}</p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button href={route} target="_blank" rel="noreferrer" variant="dark">Traçar rota</Button>
            <Button href={waLink(church.whatsapp, 'Olá! Gostaria de mais informações sobre a igreja.')} target="_blank" rel="noreferrer" variant="outline">Falar no WhatsApp</Button>
          </div>
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-brand-900/10 bg-brand-50">
          <iframe title="Mapa da igreja" src={map} className="h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </Section>
  )
}
