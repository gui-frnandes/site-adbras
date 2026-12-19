import { useEffect, useState } from 'react'
import App from '../App'
import { apply, setCultos, snapshot } from '../data/site'
import { loadYear } from '../lib/schedule'
import { supabase } from '../lib/supabase'
import { EditContext } from './EditContext'
import CultosEditor from './CultosEditor'
import Field, { input } from './Field'
import { sections } from './schema'

const btn = 'rounded-full bg-brand-900 px-5 py-2 text-sm font-bold text-white disabled:opacity-50'
// o Supabase devolve o motivo da falha no endereço
const authError = new URLSearchParams(location.hash.slice(1) || location.search).get('error_description')
const groups = {
  top: ['church'], contato: ['titles', 'church'], mensagens: ['titles', 'church'], oracao: ['titles', 'church'],
  cultos: ['titles', 'congregations', 'services', 'servicesNote'], sobre: ['titles', 'beliefs'], ministerios: ['titles', 'ministries'],
  eventos: ['titles', 'events'], galeria: ['titles', 'gallery'], ofertas: ['titles', 'giving'],
}
const Box = ({ children }) => <main className="mx-auto max-w-2xl space-y-4 px-5 py-10">{children}</main>

export default function Admin() {
  const [user, setUser] = useState()
  const [allowed, setAllowed] = useState()
  const [data, setData] = useState(() => structuredClone(snapshot()))
  const [msg, setMsg] = useState('')
  const [open, setOpen] = useState(null)
  const [cult, setCult] = useState({ rows: null, dirty: [], removed: [] })
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState('')

  useEffect(() => {
    if (!supabase) return
    supabase.auth.initialize().then(({ error }) => error && setFailure(error.message))
    const { data: sub } = supabase.auth.onAuthStateChange((_, s) => setUser(s?.user ?? null))
    return () => sub.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (user) supabase.from('admins').select('email').then(({ data }) => setAllowed(!!data?.length))
  }, [user])

  useEffect(() => {
    if (open === 'cultos' && allowed && !cult.rows) {
      loadYear().then((rows) => { setCultos(rows); setCult((c) => ({ ...c, rows })) }).catch(() => setMsg('Não foi possível carregar a programação. A tabela cultos já foi criada no Supabase?'))
    }
  }, [open, allowed, cult.rows])

  if (!supabase) return <Box><p>Falta configurar o Supabase. Veja o arquivo PAINEL.md.</p></Box>
  const login = () => supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${location.origin}/?admin` } })
  if (user === null) return <Box><h1 className="text-2xl font-extrabold">Painel</h1><button className={btn} onClick={login}>Entrar com Google</button>{(authError || failure) && (
    <p role="alert">Não foi possível entrar: {authError || failure} (projeto: {new URL(import.meta.env.VITE_SUPABASE_URL).host})</p>
  )}</Box>
  if (!user || allowed === undefined) return <Box><p>Carregando…</p></Box>
  const logout = <button className="underline" onClick={async () => { await supabase.auth.signOut(); location.href = '/' }}>Sair</button>
  if (!allowed) return <Box><p>{user.email} não tem acesso ao painel.</p>{logout}</Box>

  const set = (key, value) => {
    const next = typeof value === 'function' ? value(data[key]) : value
    apply({ [key]: next }) // prévia ao vivo no próprio site
    setData({ ...data, [key]: next })
    setMsg('Alterações não salvas')
  }

  const editRows = (op) => {
    setCult(({ rows, dirty, removed }) => {
      const d = new Set(dirty)
      const rm = new Set(removed)
      let next = rows
      if (op.add) { next = [...rows, ...op.add]; op.add.forEach((r) => d.add(r.id)) }
      if (op.patch) { next = rows.map((r) => (r.id === op.patch.id ? { ...r, ...op.patch } : r)); d.add(op.patch.id) }
      if (op.remove) { next = rows.filter((r) => r.id !== op.remove); d.delete(op.remove); rm.add(op.remove) }
      setCultos(next) // prévia ao vivo
      return { rows: next, dirty: [...d], removed: [...rm] }
    })
    setMsg('Alterações não salvas')
  }

  const save = async () => {
    const changed = (cult.rows || []).filter((r) => cult.dirty.includes(r.id))
    if (changed.some((r) => !r.dia || !r.nome.trim())) return setMsg('Preencha a data e o nome de todos os cultos.')
    setBusy(true)
    let { error } = await supabase.from('content').upsert({ id: 1, data })
    for (let i = 0; !error && i < changed.length; i += 500) {
      const part = changed.slice(i, i + 500).map(({ id, dia, hora, nome, congregacao, nota, destaque }) => ({ id, dia, hora: hora || null, nome: nome.trim(), congregacao, nota, destaque }))
      error = (await supabase.from('cultos').upsert(part)).error
    }
    if (!error && cult.removed.length) error = (await supabase.from('cultos').delete().in('id', cult.removed)).error
    if (!error) setCult((c) => ({ ...c, dirty: [], removed: [] }))
    setBusy(false)
    setMsg(error ? 'Não foi possível salvar. Tente de novo.' : 'Salvo! Já está no site.')
  }

  const congNames = ['Sede', ...data.congregations.map((c) => c.name).filter(Boolean)]
  const shown = sections.filter((x) => (groups[open] || []).includes(x.key))

  return (
    <EditContext.Provider value={setOpen}>
      <div className="pb-20"><App /></div>
      {open && (
        <aside className="fixed bottom-14 right-0 top-0 z-[60] w-full space-y-6 overflow-y-auto bg-white p-5 shadow-2xl sm:w-[28rem]">
          <button className="float-right underline" onClick={() => setOpen(null)}>Fechar</button>
          {shown.map(({ key, title, fields, list }) => (
            <div key={key} className="space-y-3">
              {key !== 'titles' && key === 'congregations' && (
                <CultosEditor rows={cult.rows} edit={editRows} services={data.services} congs={congNames} />
              )}
              <h2 className="text-xl font-extrabold">{title}</h2>
              {!fields && <textarea aria-label={title} className={input} value={data[key]} onChange={(e) => set(key, e.target.value)} />}
              {fields && !list && fields.map(([f, label, type]) => {
                const t = key === 'titles' // os textos ficam um grupo por seção
                return (
                  <Field key={f} label={label} type={type} options={congNames} value={(t ? data.titles[open] : data[key])?.[f]}
                    onChange={(v) => set(key, (o) => (t ? { ...o, [open]: { ...o[open], [f]: v } } : { ...o, [f]: v }))} />
                )
              })}
              {list && data[key].map((item, i) => (
                <fieldset key={item._id ?? i} className="space-y-3 rounded-2xl border border-brand-900/15 bg-brand-50 p-4">
                  {fields.map(([f, label, type]) => (
                    <Field key={f} label={label} type={type} options={congNames} value={item[f]}
                      onChange={(v) => set(key, (l) => l.map((x, j) => (j === i ? { ...x, [f]: v } : x)))} />
                  ))}
                  <button className="text-sm underline" onClick={() => confirm('Excluir este item?') && set(key, (l) => l.filter((_, j) => j !== i))}>Excluir</button>
                </fieldset>
              ))}
              {list && <button className={btn} onClick={() => set(key, (l) => [...l, { _id: crypto.randomUUID() }])}>+ Adicionar</button>}
            </div>
          ))}
        </aside>
      )}
      <div className="fixed inset-x-0 bottom-0 z-[70] flex h-14 items-center gap-4 bg-brand-900 px-5 text-sm text-white">
        <button className="rounded-full bg-accent-400 px-5 py-1.5 font-bold text-brand-900 disabled:opacity-50" disabled={busy} onClick={save}>{busy ? 'Salvando…' : 'Salvar'}</button>
        <p role="status" className="flex-1">{msg || 'Modo de edição: clique em Editar na seção que quiser mudar.'}</p>
        {logout}
      </div>
    </EditContext.Provider>
  )
}
