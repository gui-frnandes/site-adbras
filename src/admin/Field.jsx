import { useState } from 'react'
import { supabase } from '../lib/supabase'

export const input = 'mt-1 w-full rounded-lg border border-brand-900/20 bg-white px-3 py-2 font-normal'
const days = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado']

export default function Field({ label, type = 'text', value, onChange, options = [] }) {
  const [status, setStatus] = useState('')

  const upload = async (file) => {
    if (!file) return
    setStatus('Enviando…')
    const path = `${crypto.randomUUID()}.${file.type.split('/')[1]}`
    const { error } = await supabase.storage.from('site').upload(path, file)
    if (error) return setStatus('Falha no envio. Use JPG, PNG ou WebP de até 5 MB.')
    onChange(supabase.storage.from('site').getPublicUrl(path).data.publicUrl)
    setStatus('')
  }

  let control
  if (type === 'image')
    control = (
      <span className="mt-1 flex flex-wrap items-center gap-3">
        {value && <img src={value} alt="" className="h-16 rounded-lg" />}
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => upload(e.target.files[0])} />
        {value && <button type="button" className="underline" onClick={() => onChange('')}>Remover foto</button>}
        {status}
      </span>
    )
  else if (type === 'check')
    control = <input type="checkbox" className="ml-2" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
  else if (type === 'day')
    control = (
      <select className={input} value={value ?? 0} onChange={(e) => onChange(Number(e.target.value))}>
        {days.map((d, i) => <option key={d} value={i}>{d}</option>)}
      </select>
    )
  else if (type === 'cong')
    control = (
      <select className={input} value={value || 'Sede'} onChange={(e) => onChange(e.target.value)}>
        {[...new Set([...options, value || 'Sede'])].map((c) => <option key={c}>{c}</option>)}
      </select>
    )
  else if (type === 'weeks')
    control = (
      <span className="mt-1 flex gap-4">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n}>
            <input
              type="checkbox"
              aria-label={`${n}ª semana`}
              checked={!!value?.includes(n)}
              onChange={(e) => {
                const next = e.target.checked ? [...(value || []), n] : value.filter((x) => x !== n)
                onChange(next.length ? next : undefined)
              }}
            /> {n}ª
          </span>
        ))}
      </span>
    )
  else control = <input type={type} className={input} value={value || ''} onChange={(e) => onChange(e.target.value)} />

  // div para imagem e semanas: label com vários controles clica no errado
  const Tag = type === 'image' || type === 'weeks' ? 'div' : 'label'
  return <Tag className="block text-sm font-semibold">{label}{control}</Tag>
}
