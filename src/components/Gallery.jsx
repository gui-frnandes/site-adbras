import { useContext } from 'react'
import { EditContext } from '../admin/EditContext'
import { gallery } from '../data/site'
import { Mix, Section } from './ui'

export default function Gallery() {
  const photos = gallery.filter((p) => p.image)
  const editing = useContext(EditContext)
  if (!photos.length && !editing) return null
  return (
    <Section id="galeria" eyebrow="Galeria" title={<>Nossos <Mix>momentos</Mix></>}>
      {!photos.length && <p className="text-brand-900/70">Nenhuma foto ainda. Clique em Editar para adicionar.</p>}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {photos.map((p, i) => (
          <figure key={i}>
            <img src={p.image} alt={p.caption || 'Foto da igreja'} loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
            {p.caption && <figcaption className="mt-2 text-sm text-brand-900/70">{p.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </Section>
  )
}
