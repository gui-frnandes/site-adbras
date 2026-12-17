import { church } from '../data/site'
import { Button, Mix, Section } from './ui'

export default function Messages() {
  const id = church.youtubeChannelId
  const uploads = id.startsWith('UC') ? `UU${id.slice(2)}` : null
  return (
    <Section
      id="mensagens"
      eyebrow="Mensagens"
      title={<>Assista aos nossos <Mix>cultos</Mix>.</>}
      subtitle="Acompanhe ao vivo ou veja as pregações mais recentes no nosso canal."
      tone="white"
    >
      {uploads ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-accent-500">Ao vivo</p>
            <div className="aspect-video overflow-hidden rounded-3xl bg-brand-900">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube.com/embed/live_stream?channel=${id}`}
                title="Transmissão ao vivo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-accent-500">Últimas mensagens</p>
            <div className="aspect-video overflow-hidden rounded-3xl bg-brand-900">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube.com/embed/videoseries?list=${uploads}`}
                title="Últimas mensagens"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-brand-900 p-8 text-white sm:p-12">
          <p className="max-w-xl text-2xl font-extrabold">TV AD Brás Rio Claro</p>
          <p className="max-w-xl text-brand-100">Transmissões ao vivo e mensagens gravadas no nosso canal do YouTube.</p>
          <Button href={church.youtube} target="_blank" rel="noreferrer">Acessar o canal no YouTube</Button>
        </div>
      )}
    </Section>
  )
}
