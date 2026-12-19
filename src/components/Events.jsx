import { events } from '../data/site'
import { downloadIcs, googleLink } from '../lib/calendar'
import { Mix, Section } from './ui'

const fmt = (iso) => {
  const d = new Date(iso + 'T12:00:00')
  return {
    day: d.toLocaleDateString('pt-BR', { day: '2-digit' }),
    month: d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', ''),
  }
}

export default function Events() {
  const upcoming = events.filter((e) => new Date(e.date + 'T23:59:59') >= new Date())
  return (
    <Section id="eventos" eyebrow="Agenda" title={<>Próximos <Mix>eventos</Mix></>}>
      {upcoming.length === 0 ? (
        <p className="text-brand-900/70">Em breve novos eventos. Acompanhe nosso Instagram.</p>
      ) : (
        <ul className="divide-y divide-brand-900/10 border-y border-brand-900/10">
          {upcoming.map((e) => {
            const { day, month } = fmt(e.date)
            return (
              <li key={e.title + e.date} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:gap-8">
                <div className="w-20 shrink-0 text-center">
                  <p className="text-4xl font-extrabold leading-none">{day}</p>
                  <p className="text-sm font-bold uppercase tracking-wider text-accent-500">{month}</p>
                </div>
                {e.image && <img src={e.image} alt="" className="aspect-video w-full rounded-2xl object-cover sm:w-40" />}
                <div className="flex-1">
                  <h3 className="text-xl font-extrabold">{e.title}</h3>
                  <p className="mt-1 text-brand-900/70">{e.desc}</p>
                  <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
                    <a href={googleLink(e)} target="_blank" rel="noreferrer" className="underline">＋ Google Agenda</a>
                    <button type="button" onClick={() => downloadIcs(e)} className="underline">Apple / Outlook (.ics)</button>
                  </p>
                </div>
                <p className="text-sm font-semibold text-brand-900/60">{e.time && `${e.time.replace(':', 'h')} · `}{e.place}</p>
              </li>
            )
          })}
        </ul>
      )}
    </Section>
  )
}
