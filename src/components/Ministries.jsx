import { ministries } from '../data/site'
import { Mix, Section } from './ui'

export default function Ministries() {
  return (
    <Section
      id="ministerios"
      eyebrow="Ministérios"
      title={<>Cresça e sirva em <Mix>comunidade</Mix>.</>}
      subtitle="Cada fase da vida tem um espaço para aprender, servir e criar amizades verdadeiras."
      tone="dark"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ministries.map((m) => (
          <article key={m.name} className="group rounded-3xl border border-white/10 bg-white/5 p-7 transition hover:bg-white/10">
            {m.image && <img src={m.image} alt="" className="mb-5 aspect-video w-full rounded-2xl object-cover" />}
            <div className="mb-6 h-1 w-10 rounded bg-accent-400 transition-all group-hover:w-16" />
            <h3 className="text-xl font-extrabold">{m.name}</h3>
            <p className="mt-2 text-brand-100">{m.desc}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
