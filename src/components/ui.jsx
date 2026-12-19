import { useEffect, useRef, useState } from 'react'
import EditButton from '../admin/EditButton'
import { titles } from '../data/site'

// Texto com *palavra* vira a palavra em letra cursiva.
const parse = (text) => text.split(/\*(.+?)\*/).map((part, i) => (i % 2 ? <Mix key={i}>{part}</Mix> : part))

// Fica verdadeiro quando o elemento entra na tela (para as animações de entrada).
function useSeen() {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setSeen(true)
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.1 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, seen]
}

export function Section({ id, eyebrow: eyebrowProp, title: titleProp, subtitle: subtitleProp, children, tone = 'light' }) {
  const dark = tone === 'dark'
  const t = titles[id] || {}
  const eyebrow = t.eyebrow ?? eyebrowProp
  const subtitle = t.subtitle ?? subtitleProp
  const title = t.title ? parse(t.title) : titleProp
  const [ref, seen] = useSeen()
  const on = seen ? 'is-visible' : ''
  return (
    <section id={id} className={`relative ${dark ? 'bg-brand-900 text-white' : tone === 'white' ? 'bg-brand-50' : ''}`}>
      <EditButton id={id} />
      <div ref={ref} className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <div className={`reveal max-w-2xl ${on}`}>
          {eyebrow && (
            <p className={`text-sm font-bold uppercase tracking-[0.2em] ${dark ? 'text-accent-400' : 'text-accent-500'}`}>{eyebrow}</p>
          )}
          <h2 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{title}</h2>
          {subtitle && <p className={`mt-4 text-lg ${dark ? 'text-brand-100' : 'text-brand-900/70'}`}>{subtitle}</p>}
        </div>
        <div className={`reveal-group mt-12 ${on}`}>{children}</div>
      </div>
    </section>
  )
}

// A cursiva é menor que a fonte normal, então é ampliada; letras altas precisam de menos.
const tall = /[bdfhklt\p{Lu}]/u

// Alterna letras comuns com letras cursivas dentro de uma palavra/frase.
export function Mix({ children }) {
  const text = String(children)
  return (
    <span aria-label={text}>
      {[...text].map((c, i) =>
        i % 2 === 1 && c !== ' ' ? (
          <span key={i} aria-hidden="true" className={`font-script font-bold leading-[0] ${tall.test(c) ? 'text-[1.15em]' : 'text-[1.55em]'}`}>{c}</span>
        ) : (
          <span key={i} aria-hidden="true">{c}</span>
        ),
      )}
    </span>
  )
}

export function Button({ href, children, variant = 'primary', ...rest }) {
  const styles = {
    primary: 'bg-accent-400 text-brand-900 hover:bg-accent-500',
    dark: 'bg-brand-900 text-white hover:bg-brand-700',
    ghost: 'border border-white/40 text-white hover:bg-white/10',
    outline: 'border border-brand-900/20 text-brand-900 hover:bg-brand-900/5',
  }
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-bold transition ${styles[variant]}`}
      {...rest}
    >
      {children}
    </a>
  )
}

export const waLink = (number, text) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`
