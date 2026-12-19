import { useState } from 'react'
import { expand } from '../lib/schedule'
import { input } from './Field'

const months = ['Todos os meses', 'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
const key = (r) => [r.dia, r.hora, r.nome, r.congregacao].join('|')

export default function CultosEditor({ rows, edit, congs, services }) {
  const now = new Date()
  const [month, setMonth] = useState(now.getMonth() + 1)
  const [cong, setCong] = useState('')
  const [year, setYear] = useState(now.getMonth() >= 10 ? now.getFullYear() + 1 : now.getFullYear())
  const [note, setNote] = useState('')
  if (!rows) return <p>Carregando a programação do ano…</p>

  const list = rows
    .filter((r) => (!month || Number(r.dia.slice(5, 7)) === month) && (!cong || r.congregacao === cong))
    .sort((a, b) => (a.dia + a.hora).localeCompare(b.dia + b.hora))

  const generate = () => {
    const have = new Set(rows.map(key))
    const fresh = expand(services, new Date(year, 0, 1), new Date(year, 11, 31)).filter((r) => !have.has(key(r)))
    if (!confirm(`Adicionar ${fresh.length} cultos de ${year} a partir do modelo semanal?`)) return
    edit({ add: fresh })
    setNote(`${fresh.length} cultos adicionados. Revise e clique em Salvar.`)
  }

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-extrabold">Programação do ano</h2>
      <p className="text-sm">O site mostra só os cultos dos próximos 15 dias. Aqui ficam todos, de todas as congregações.</p>
      <div className="flex flex-wrap items-end gap-2 rounded-2xl bg-brand-50 p-3 text-sm font-semibold">
        <label>Ano<input type="number" className={`${input} w-24`} value={year} onChange={(e) => setYear(Number(e.target.value))} /></label>
        <button type="button" className="rounded-full bg-brand-900 px-4 py-2 text-white" onClick={generate}>Gerar o ano pelo modelo semanal</button>
        {note && <p className="w-full font-normal">{note}</p>}
      </div>
      <div className="flex gap-2">
        <select aria-label="Mês" className={input} value={month} onChange={(e) => setMonth(Number(e.target.value))}>
          {months.map((m, i) => <option key={m} value={i}>{m}</option>)}
        </select>
        <select aria-label="Congregação" className={input} value={cong} onChange={(e) => setCong(e.target.value)}>
          <option value="">Todas as congregações</option>
          {congs.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      {list.slice(0, 60).map((r) => {
        const set = (f) => (e) => edit({ patch: { id: r.id, [f]: e.target.type === 'checkbox' ? e.target.checked : e.target.value } })
        return (
          <fieldset key={r.id} className="grid grid-cols-2 gap-2 rounded-2xl border border-brand-900/15 bg-brand-50 p-3 text-sm">
            <input aria-label="Data" type="date" className={input} value={r.dia} onChange={set('dia')} />
            <input aria-label="Horário" type="time" className={input} value={r.hora} onChange={set('hora')} />
            <input aria-label="Nome do culto" placeholder="Nome do culto" className={`${input} col-span-2`} value={r.nome} onChange={set('nome')} />
            <select aria-label="Congregação do culto" className={input} value={r.congregacao} onChange={set('congregacao')}>
              {[...new Set([...congs, r.congregacao])].map((c) => <option key={c}>{c}</option>)}
            </select>
            <label className="flex items-center gap-2"><input type="checkbox" checked={!!r.destaque} onChange={set('destaque')} /> Destacar</label>
            <input aria-label="Observação" placeholder="Observação" className={`${input} col-span-2`} value={r.nota} onChange={set('nota')} />
            <button type="button" className="text-left underline" onClick={() => confirm('Excluir este culto?') && edit({ remove: r.id })}>Excluir</button>
          </fieldset>
        )
      })}
      {list.length > 60 && <p className="text-sm">Mostrando 60 de {list.length}. Filtre por mês ou congregação.</p>}
      {list.length === 0 && <p className="text-sm">Nenhum culto neste filtro.</p>}
      <button type="button" className="rounded-full bg-brand-900 px-5 py-2 text-sm font-bold text-white"
        onClick={() => edit({ add: [{ id: crypto.randomUUID(), dia: new Date().toLocaleDateString('sv-SE'), hora: '19:00', nome: '', congregacao: congs[0] || 'Sede', nota: '', destaque: false }] })}>
        + Adicionar culto
      </button>
    </div>
  )
}
