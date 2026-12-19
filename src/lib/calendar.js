import { church } from '../data/site'

const pad = (n) => String(n).padStart(2, '0')
const stamp = (d) => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}`

// Sem horário: evento de dia inteiro. Com horário: dura 2 horas.
function range(e) {
  const [y, m, d] = e.date.split('-').map(Number)
  if (!e.time) return { allDay: true, start: stamp(new Date(Date.UTC(y, m - 1, d))), end: stamp(new Date(Date.UTC(y, m - 1, d + 1))) }
  const [h, min] = e.time.split(':').map(Number)
  const at = (dt) => `${stamp(dt)}T${pad(dt.getUTCHours())}${pad(dt.getUTCMinutes())}00`
  return { start: at(new Date(Date.UTC(y, m - 1, d, h, min))), end: at(new Date(Date.UTC(y, m - 1, d, h + 2, min))) }
}

const where = (e) => [e.place, church.address].filter(Boolean).join(' — ')

export function googleLink(e) {
  const { start, end } = range(e)
  const q = { text: e.title, details: e.desc || '', location: where(e), ctz: 'America/Sao_Paulo' }
  const params = Object.entries(q).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&')
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&${params}&dates=${start}/${end}`
}

const esc = (t = '') => String(t).replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n')

// Arquivo .ics: funciona no Apple Calendar, Outlook e também no Google.
export function downloadIcs(e) {
  const { allDay, start, end } = range(e)
  const day = allDay ? ';VALUE=DATE' : ''
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AD Brás Rio Claro//Site//PT', 'BEGIN:VEVENT',
    `UID:${e.date}-${Date.now()}@adbras`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, '')}`,
    `DTSTART${day}:${start}`, `DTEND${day}:${end}`,
    `SUMMARY:${esc(e.title)}`, `DESCRIPTION:${esc(e.desc)}`, `LOCATION:${esc(where(e))}`,
    'END:VEVENT', 'END:VCALENDAR',
  ]
  const url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: 'evento.ics' })
  a.click()
  URL.revokeObjectURL(url)
}
