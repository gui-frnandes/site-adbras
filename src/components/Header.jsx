import { useState } from 'react'
import { church } from '../data/site'

const links = [
  ['Cultos', '#cultos'],
  ['Sobre', '#sobre'],
  ['Ministérios', '#ministerios'],
  ['Eventos', '#eventos'],
  ['Mensagens', '#mensagens'],
  ['Contato', '#contato'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-brand-900/5 bg-paper/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
          {church.logoEscura ? (
            <img src={church.logoEscura} alt="" className="h-9" />
          ) : (
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-900 text-sm text-accent-400">AD</span>
          )}
          {church.name}
        </a>
        <nav className="hidden items-center gap-7 text-sm font-semibold md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-brand-900/70 hover:text-brand-900">{label}</a>
          ))}
          <a href="#ofertas" className="rounded-full bg-brand-900 px-5 py-2 text-white hover:bg-brand-700">Contribua</a>
          <a href="/?admin" className="rounded-full border border-brand-900/30 px-5 py-2 hover:border-brand-900">Entrar</a>
        </nav>
        <button
          className="grid h-10 w-10 place-items-center rounded-lg md:hidden"
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="space-y-1.5">
            <span className="block h-0.5 w-6 bg-brand-900" />
            <span className="block h-0.5 w-6 bg-brand-900" />
            <span className="block h-0.5 w-6 bg-brand-900" />
          </span>
        </button>
      </div>
      {open && (
        <nav className="border-t border-brand-900/5 bg-paper px-5 pb-5 md:hidden">
          {[...links, ['Contribua', '#ofertas'], ['Entrar', '/?admin']].map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block py-3 font-semibold">{label}</a>
          ))}
        </nav>
      )}
    </header>
  )
}
