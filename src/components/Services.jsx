import { services, servicesNote } from '../data/site'
import { Mix, Section } from './ui'

const fmt = (t) => t.replace(':00', 'h').replace(':', 'h')

export default function Services() {
  return (
    <Section
      id="cultos"
      eyebrow="Cultos e programação"
      title={<>Há um lugar para você na nossa <Mix>semana</Mix>.</>}
      subtitle="Participe de qualquer um dos nossos encontros. Será um prazer receber você."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <article
            key={s.name + s.dayName}
            className={`flex flex-col rounded-3xl border p-6 transition hover:-translate-y-1 ${
              s.highlight
                ? 'border-transparent bg-brand-900 text-white'
                : 'border-brand-900/10 bg-brand-50'
            }`}
          >
            <span
              className={`self-start rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                s.highlight ? 'bg-accent-400 text-brand-900' : 'bg-brand-900 text-white'
              }`}
            >
              {s.dayName}
            </span>
            <p className={`mt-5 text-5xl font-extrabold leading-none ${s.highlight ? 'text-accent-400' : 'text-accent-500'}`}>
              {fmt(s.time)}
            </p>
            <h3 className="mt-3 text-xl font-extrabold">{s.name}</h3>
            {s.note && (
              <p className={`mt-2 text-sm ${s.highlight ? 'text-brand-100' : 'text-brand-900/60'}`}>{s.note}</p>
            )}
          </article>
        ))}
      </div>
      <p className="mt-8 text-sm font-semibold text-brand-900/60">{servicesNote}</p>
    </Section>
  )
}
