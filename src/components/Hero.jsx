import EditButton from '../admin/EditButton'
import { church, services } from '../data/site'
import { Button, Mix } from './ui'

function nextService(now = new Date()) {
  const candidates = []
  for (let add = 0; add < 8; add++) {
    const d = new Date(now)
    d.setDate(now.getDate() + add)
    for (const s of services.filter((s) => s.day === d.getDay())) {
      const [h, m] = s.time.split(':').map(Number)
      const when = new Date(d)
      when.setHours(h, m, 0, 0)
      const nthOfMonth = Math.ceil(d.getDate() / 7)
      if (s.nth && !s.nth.includes(nthOfMonth)) continue
      if (when > now) candidates.push({ ...s, when })
    }
  }
  return candidates.sort((a, b) => a.when - b.when)[0]
}

export default function Hero() {
  const next = nextService()
  const label = next
    ? `${next.when.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })} às ${next.time.replace(':00', 'h').replace(':', 'h')}`
    : ''
  return (
    <section id="top" className="relative overflow-hidden bg-brand-900 text-white">
      <EditButton id="top" />
      {church.heroImage && (
        <img src={church.heroImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      )}
      <div className="pointer-events-none absolute -right-32 -top-32 h-[32rem] w-[32rem] rounded-full bg-accent-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-[28rem] w-[28rem] rounded-full bg-brand-600/50 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:py-36">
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
              <p className="font-bold first-letter:uppercase">{next.name} — {label}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
