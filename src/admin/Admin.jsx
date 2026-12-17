import { useEffect, useState } from 'react'
import { snapshot } from '../data/site'
import { supabase } from '../lib/supabase'
import Field, { input } from './Field'
import { sections } from './schema'

const btn = 'rounded-full bg-brand-900 px-5 py-2 text-sm font-bold text-white disabled:opacity-50'
// o Supabase devolve o motivo da falha no endereço
const authError = new URLSearchParams(location.hash.slice(1) || location.search).get('error_description')
const Box = ({ children }) => <main className="mx-auto max-w-2xl space-y-4 px-5 py-10">{children}</main>

export default function Admin() {
  const [user, setUser] = useState()
  const [allowed, setAllowed] = useState()
  const [data, setData] = useState(() => structuredClone(snapshot()))
  const [msg, setMsg] = useState('')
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

  if (!supabase) return <Box><p>Falta configurar o Supabase. Veja o arquivo PAINEL.md.</p></Box>
  const login = () => supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${location.origin}/?admin` } })
  if (user === null) return <Box><h1 className="text-2xl font-extrabold">Painel</h1><button className={btn} onClick={login}>Entrar com Google</button>{(authError || failure) && (
    <p role="alert">Não foi possível entrar: {authError || failure} (projeto: {new URL(import.meta.env.VITE_SUPABASE_URL).host})</p>
  )}</Box>
  if (!user || allowed === undefined) return <Box><p>Carregando…</p></Box>
  const logout = <button className="underline" onClick={() => supabase.auth.signOut()}>Sair</button>
  if (!allowed) return <Box><p>{user.email} não tem acesso ao painel.</p>{logout}</Box>

  const set = (key, value) => {
    setData((d) => ({ ...d, [key]: typeof value === 'function' ? value(d[key]) : value }))
    setMsg('Alterações não salvas')
  }

  const save = async () => {
    setBusy(true)
    const { error } = await supabase.from('content').upsert({ id: 1, data })
    setBusy(false)
    setMsg(error ? 'Não foi possível salvar. Tente de novo.' : 'Salvo! Já está no site.')
  }

  return (
    <Box>
      <div className="flex justify-between"><h1 className="text-2xl font-extrabold">Painel do site</h1>{logout}</div>
      {sections.map(({ key, title, fields, list }) => (
        <details key={key} className="rounded-2xl border border-brand-900/15 p-4">
          <summary className="cursor-pointer font-bold">{title}</summary>
          <div className="mt-4 space-y-3">
            {!fields && <textarea aria-label={title} className={input} value={data[key]} onChange={(e) => set(key, e.target.value)} />}
            {fields && !list && fields.map(([f, label, type]) => (
              <Field key={f} label={label} type={type} value={data[key][f]} onChange={(v) => set(key, (o) => ({ ...o, [f]: v }))} />
            ))}
            {list && data[key].map((item, i) => (
              <fieldset key={item._id ?? i} className="space-y-3 rounded-xl bg-brand-50 p-3">
                {fields.map(([f, label, type]) => (
                  <Field key={f} label={label} type={type} value={item[f]}
                    onChange={(v) => set(key, (l) => l.map((x, j) => (j === i ? { ...x, [f]: v } : x)))} />
                ))}
                <button className="text-sm underline" onClick={() => confirm('Excluir este item?') && set(key, (l) => l.filter((_, j) => j !== i))}>Excluir</button>
              </fieldset>
            ))}
            {list && <button className={btn} onClick={() => set(key, (l) => [...l, { _id: crypto.randomUUID() }])}>Adicionar</button>}
          </div>
        </details>
      ))}
      <div className="sticky bottom-0 flex items-center gap-4 bg-paper py-4">
        <button className={btn} disabled={busy} onClick={save}>{busy ? 'Salvando…' : 'Salvar'}</button>
        <p role="status" className="text-sm">{msg}</p>
      </div>
    </Box>
  )
}
