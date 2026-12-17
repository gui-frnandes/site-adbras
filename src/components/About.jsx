import { beliefs, church } from '../data/site'
import { Mix, Section } from './ui'

export default function About() {
  return (
    <Section
      id="sobre"
      eyebrow="Sobre nós"
      title={<>Em que <Mix>cremos</Mix></>}
      subtitle={`A ${church.fullName} é uma comunidade cristã, comprometida com a Palavra de Deus e com o cuidado das pessoas.`}
      tone="white"
    >
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {beliefs.map((b, i) => (
          <div key={b.title} className="border-t-2 border-brand-900 pt-5">
            <span className="text-sm font-bold text-accent-500">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-1 text-xl font-extrabold">{b.title}</h3>
            <p className="mt-2 text-brand-900/70">{b.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
