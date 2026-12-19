// ===== Edite aqui os dados do site =====

export const church = {
  logo: '/logo.png', // versão clara, para fundo escuro (topo e rodapé)
  logoEscura: '', // versão escura, para o menu branco (opcional)
  name: 'AD Brás Rio Claro',
  fullName: 'Assembleia de Deus Brás — Rio Claro',
  heroTitle: 'Venha como você está.',
  heroHighlight: 'Encontre esperança.',
  tagline: 'Uma igreja de braços abertos para você e sua família.',
  address: 'R. Dezessete, 516-542 — Consolação, Rio Claro — SP, 13503-280',
  mapsQuery: 'R. Dezessete, 516-542, Consolação, Rio Claro - SP, 13503-280',
  // Número em teste. Trocar para o da igreja/liderança: 5519997008335 (Vice-presidente Renan Fracaroli)
  whatsapp: '5519986069048',
  whatsappLabel: '(19) 98606-9048',
  instagram: 'https://www.instagram.com/adbrasrioclaro',
  youtube: 'https://www.youtube.com/@tvadbrasrioclaro',
  // Para incorporar vídeos e transmissão ao vivo, coloque o ID do canal (começa com "UC").
  // Onde achar: YouTube Studio > Configurações > Canal > Configurações avançadas.
  youtubeChannelId: '',
}

// day: 0 = domingo ... 6 = sábado
// nth: semanas do mês em que acontece (1 = primeiro, 2 = segundo...). Sem "nth" = toda semana.
export const services = [
  { day: 0, dayName: 'Domingo', time: '08:00', name: 'Escola Bíblica Dominical', note: 'Oração às 8h, café da manhã às 8h30 e Escola Bíblica às 9h.' },
  { day: 0, dayName: 'Domingo', time: '18:30', name: 'Culto da Família' },
  { day: 2, dayName: 'Terça-feira', time: '19:00', name: 'Culto de Ensino' },
  { day: 3, dayName: 'Quarta-feira', time: '09:00', name: 'Culto de Oração' },
  { day: 6, dayName: '2º sábado do mês', time: '19:30', name: 'Santa Ceia', note: 'Venha celebrar a Ceia do Senhor.', nth: [2], highlight: true },
  { day: 6, dayName: '3º sábado do mês', time: '19:30', name: 'Aviva Jovem', note: 'Culto da UMADRIC, o departamento de jovens.', nth: [3], highlight: true },
  { day: 6, dayName: '4º sábado do mês', time: '19:30', name: 'Culto da CIBE', note: 'Culto do departamento de mulheres.', nth: [4], highlight: true },
]

export let servicesNote = 'No 1º sábado do mês, geralmente não há culto.'

// Textos de exemplo — revise com a liderança.
export const beliefs = [
  { title: 'A Bíblia', text: 'Cremos na Bíblia como a Palavra de Deus, inspirada, inerrante e suficiente para a fé e a vida.' },
  { title: 'Um só Deus', text: 'Cremos em um só Deus, eternamente existente em três Pessoas: Pai, Filho e Espírito Santo.' },
  { title: 'Salvação em Cristo', text: 'Cremos que Jesus morreu e ressuscitou, e que somos salvos pela graça, mediante a fé.' },
  { title: 'Batismo e Ceia', text: 'Cremos no batismo nas águas por imersão e na Santa Ceia como memorial do sacrifício de Cristo.' },
  { title: 'Espírito Santo', text: 'Cremos no batismo com o Espírito Santo e nos dons que Ele concede à Igreja.' },
  { title: 'A volta de Jesus', text: 'Cremos na volta pessoal e gloriosa de Jesus para buscar a sua Igreja.' },
]

export const ministries = [
  { name: 'Kids', desc: 'Ensinando a Palavra às crianças de forma criativa e cheia de alegria.' },
  { name: 'UMADRIC', desc: 'Departamento de jovens: uma geração apaixonada por Jesus, vivendo com propósito.' },
  { name: 'Catedral Adoração', desc: 'Ministério de louvor que conduz a igreja à presença de Deus.' },
  { name: 'CIBE', desc: 'Departamento de mulheres: comunhão, cuidado e crescimento espiritual.' },
  { name: 'Varões', desc: 'Homens firmados na Palavra, servindo à família e à igreja.' },
  { name: 'Pandeiros', desc: 'Ministério de adoração com pandeiros, louvando a Deus com alegria.' },
]

// Eventos de exemplo — substitua pelos reais.
export const events = [
  { date: '2027-01-02', title: 'Culto de Santa Ceia', place: 'Templo sede', desc: 'Segundo sábado do mês: venha celebrar a Ceia do Senhor.' },
  { date: '2027-01-17', title: 'Domingo de Celebração', place: 'Templo sede', desc: 'Um dia especial de louvor e comunhão para toda a família.' },
  { date: '2027-02-06', title: 'Aviva Jovem', place: 'Templo sede', desc: 'Culto da UMADRIC: uma noite de adoração, Palavra e comunhão.' },
]

// Dados para oferta/dízimo — preencha com os dados reais da igreja.
export const giving = {
  pixKey: 'Chave PIX da igreja (preencher)',
  pixHolder: 'Assembleia de Deus Brás — Rio Claro',
  bank: '',
}

export const gallery = []

// Congregações além da sede (o nome é usado nos cultos).
export const congregations = [{ name: 'Sede', address: '' }]

// Cultos com data (vêm da tabela cultos).
export const cultos = []
export const setCultos = (rows) => cultos.splice(0, Infinity, ...rows)

// Textos de cada seção. No título, *asteriscos* marcam a palavra em letra cursiva.
export const titles = {
  cultos: { eyebrow: 'Cultos e programação', title: 'Há um lugar para você na nossa *semana*.', subtitle: 'Participe de qualquer um dos nossos encontros. Será um prazer receber você.' },
  sobre: { eyebrow: 'Sobre nós', title: 'Em que *cremos*', subtitle: `A ${church.fullName} é uma comunidade cristã, comprometida com a Palavra de Deus e com o cuidado das pessoas.` },
  ministerios: { eyebrow: 'Ministérios', title: 'Cresça e sirva em *comunidade*.', subtitle: 'Cada fase da vida tem um espaço para aprender, servir e criar amizades verdadeiras.' },
  eventos: { eyebrow: 'Agenda', title: 'Próximos *eventos*', subtitle: '' },
  mensagens: { eyebrow: 'Mensagens', title: 'Assista aos nossos *cultos*.', subtitle: 'Acompanhe ao vivo ou veja as pregações mais recentes no nosso canal.' },
  galeria: { eyebrow: 'Galeria', title: 'Nossos *momentos*', subtitle: '' },
  ofertas: { eyebrow: 'Dízimos e ofertas', title: 'Generosidade que *transforma* vidas.', subtitle: '“Cada um dê conforme determinou em seu coração, não com pesar ou por obrigação, pois Deus ama quem dá com alegria.” — 2 Coríntios 9:7' },
  oracao: { eyebrow: 'Pedido de oração', title: 'Podemos *orar* por você?', subtitle: 'Conte o que está no seu coração. Sua mensagem será enviada por WhatsApp à nossa equipe de oração.' },
  contato: { eyebrow: 'Contato', title: 'Venha nos *visitar*.', subtitle: '' },
}

export const snapshot = () => ({ titles, congregations, church, giving, services, servicesNote, beliefs, ministries, events, gallery })

// Substitui os dados padrão pelo que foi salvo no painel.
export function apply(data) {
  const current = snapshot()
  for (const [key, value] of Object.entries(data)) {
    if (key === 'servicesNote') servicesNote = value
    else if (Array.isArray(current[key])) current[key].splice(0, Infinity, ...value)
    else if (current[key]) Object.assign(current[key], value)
  }
}
