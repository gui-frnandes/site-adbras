import EditButton from '../admin/EditButton'
import { church, congregations, cultos } from '../data/site'
import { upcoming, whenOf } from '../lib/schedule'
import { Button, Mix } from './ui'

export default function Hero() {
  const next = upcoming(cultos)[0]
  const label = next
    ? `${whenOf(next).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}${next.hora ? ` às ${next.hora.replace(':00', 'h').replace(':', 'h')}` : ''}`
    : ''
  return (
    <section id="top" className="relative overflow-hidden bg-brand-900 text-white">
      <EditButton id="top" />
      {church.heroImage && (
        <img src={church.heroImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      )}
      <div className="pointer-events-none absolute float -right-32 -top-32 h-[32rem] w-[32rem] rounded-full bg-accent-400/20 blur-3xl" />
      <div className="pointer-events-none absolute float-slow -bottom-40 -left-20 h-[28rem] w-[28rem] rounded-full bg-brand-600/50 blur-3xl" />
      <div className="hero-in relative mx-auto max-w-6xl px-5 py-24 sm:py-36">
        {church.logo ? (
          <img src={church.logo} alt={church.fullName} className="h-28 sm:h-40" />
        ) : (
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-accent-400">Rio Claro · SP</p>
        )}
        <h1 className="mt-5 max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">
          {church.heroTitle} <span className="text-accent-400"><Mix>{church.heroHighlight}</Mix></span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-brand-100">{church.tagline}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="#cultos">Horários dos cultos</Button>
          <Button href="#contato" variant="ghost">Como chegar</Button>
        </div>
        {next && (
          <div className="mt-14 inline-flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 backdrop-blur">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-accent-400" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-100">Próximo culto</p>
              <p className="font-bold first-letter:uppercase">{next.nome} — {label}{congregations.length > 1 && ` · ${next.congregacao}`}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
