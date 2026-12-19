import { supabase } from './supabase'

// AAAA-MM-DD no fuso local
export const ymd = (d) => d.toLocaleDateString('sv-SE')
export const whenOf = (r) => new Date(`${r.dia}T${r.hora || '23:59'}:00`)
const tidy = (r) => ({ ...r, hora: r.hora ? r.hora.slice(0, 5) : '', nota: r.nota || '' })

// Transforma o modelo semanal em cultos com data (usado para gerar o ano).
export function expand(rules, from, to) {
  const rows = []
  for (const d = new Date(from); d <= to; d.setDate(d.getDate() + 1)) {
    for (const r of rules) {
      if (r.day !== d.getDay() || (r.nth?.length && !r.nth.includes(Math.ceil(d.getDate() / 7)))) continue
      rows.push({ id: crypto.randomUUID(), dia: ymd(d), hora: r.time, nome: r.name, congregacao: r.congregation || 'Sede', nota: r.note || '', destaque: !!r.highlight })
    }
  }
  return rows
}

// Só o que ainda vai acontecer nos próximos 15 dias (hoje + 14).
export function upcoming(rows, now = new Date()) {
  const last = new Date(now)
  last.setDate(now.getDate() + 14)
  return rows.filter((r) => whenOf(r) >= now && r.dia <= ymd(last)).sort((a, b) => whenOf(a) - whenOf(b))
}

// Site público: busca só a janela de 15 dias. Se falhar, usa o modelo semanal.
export async function loadWindow(rules) {
  const from = new Date()
  const to = new Date()
  to.setDate(from.getDate() + 14)
  try {
    const { data, error } = await supabase.from('cultos').select('*').gte('dia', ymd(from)).lte('dia', ymd(to)).order('dia').order('hora').abortSignal(AbortSignal.timeout(5000))
    if (!error) return data.map(tidy)
  } catch {
    /* sem conexão ou sem tabela: cai no modelo */
  }
  return expand(rules, from, to)
}

// Painel: o ano todo (a API devolve no máximo 1000 linhas por vez).
export async function loadYear() {
  const all = []
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase.from('cultos').select('*').gte('dia', `${new Date().getFullYear()}-01-01`).order('dia').order('hora').range(from, from + 999)
    if (error) throw error
    all.push(...data.map(tidy))
    if (data.length < 1000) return all
  }
}
