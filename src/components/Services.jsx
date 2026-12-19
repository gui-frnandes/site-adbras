import { useState } from 'react'
import { congregations, cultos, servicesNote } from '../data/site'
import { upcoming, whenOf } from '../lib/schedule'
import { Section } from './ui'

const fmt = (t) => t.replace(':00', 'h').replace(':', 'h')

export default function Services() {
  const [cong, setCong] = useState('')
  const next = upcoming(cultos)
  const names = [...new Set(next.map((c) => c.congregacao))]
  const list = next.filter((c) => !cong || c.congregacao === cong)

  return (
    <Section id="cultos" eyebrow="Cultos e programação" title="Nossa programação" subtitle="Os cultos dos próximos 15 dias, na sede e nas congregações.">
      {names.length > 1 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {['', ...names].map((n) => (
            <button key={n} type="button" onClick={() => setCong(n)} aria-pressed={cong === n}
              className={`rounded-full border px-4 py-2 text-sm font-bold ${cong === n ? 'border-brand-900 bg-brand-900 text-white' : 'border-brand-900/20'}`}>
              {n || 'Todas'}
            </button>
          ))}
        </div>
      )}
      {list.length === 0 ? (
        <p className="text-brand-900/70">Nenhum culto programado para os próximos 15 dias.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => {
            const address = congregations.find((c) => c.name === s.congregacao)?.address
            return (
              <article key={s.id ?? s.dia + s.hora + s.nome + s.congregacao}
                className={`flex flex-col rounded-3xl border p-6 transition hover:-translate-y-1 hover:shadow-xl ${s.destaque ? 'border-transparent bg-brand-900 text-white' : 'border-brand-900/10 bg-brand-50'}`}>
                <span className={`self-start rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${s.destaque ? 'bg-accent-400 text-brand-900' : 'bg-brand-900 text-white'}`}>
                  {whenOf(s).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' })}
                </span>
                {s.hora && <p className={`mt-5 text-5xl font-extrabold leading-none ${s.destaque ? 'text-accent-400' : 'text-accent-500'}`}>{fmt(s.hora)}</p>}
                <h3 className="mt-3 text-xl font-extrabold">{s.nome}</h3>
                <p className="mt-1 text-sm font-semibold">📍 {s.congregacao}{address && <span className="font-normal opacity-70"> · {address}</span>}</p>
                {s.nota && <p className={`mt-2 text-sm ${s.destaque ? 'text-brand-100' : 'text-brand-900/60'}`}>{s.nota}</p>}
              </article>
            )
          })}
        </div>
      )}
      {servicesNote && <p className="mt-8 text-sm font-semibold text-brand-900/60">{servicesNote}</p>}
    </Section>
  )
}
