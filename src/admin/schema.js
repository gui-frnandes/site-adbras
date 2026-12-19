// [campo, rótulo, tipo]
export const sections = [
  { key: 'church', title: 'Igreja e contato', fields: [
    ['name', 'Nome curto'], ['fullName', 'Nome completo'], ['tagline', 'Frase do topo'],
    ['address', 'Endereço'], ['mapsQuery', 'Endereço usado no mapa'],
    ['whatsapp', 'WhatsApp (só números, com 55 e DDD)'], ['whatsappLabel', 'WhatsApp como aparece'],
    ['instagram', 'Link do Instagram'], ['youtube', 'Link do YouTube'], ['youtubeChannelId', 'ID do canal (começa com UC)'],
    ['logo', 'Logo clara (topo e rodapé, fundo escuro)', 'image'], ['logoEscura', 'Logo escura (menu branco, opcional)', 'image'], ['heroImage', 'Foto do topo', 'image'] ] },
  { key: 'services', title: 'Cultos', list: true, fields: [
    ['name', 'Nome'], ['day', 'Dia da semana', 'day'], ['dayName', 'Texto do dia (ex.: 2º sábado do mês)'],
    ['time', 'Horário', 'time'], ['note', 'Descrição'], ['nth', 'Semanas do mês (nenhuma = toda semana)', 'weeks'],
    ['highlight', 'Destacar', 'check'] ] },
  { key: 'servicesNote', title: 'Aviso abaixo dos cultos' },
  { key: 'events', title: 'Eventos', list: true, fields: [
    ['title', 'Título'], ['date', 'Data', 'date'], ['place', 'Local'], ['desc', 'Descrição'], ['image', 'Banner', 'image'] ] },
  { key: 'ministries', title: 'Ministérios', list: true, fields: [['name', 'Nome'], ['desc', 'Descrição'], ['image', 'Foto', 'image']] },
  { key: 'beliefs', title: 'Em que cremos', list: true, fields: [['title', 'Título'], ['text', 'Texto']] },
  { key: 'gallery', title: 'Galeria de fotos', list: true, fields: [['image', 'Foto', 'image'], ['caption', 'Legenda']] },
  { key: 'giving', title: 'Dízimos e ofertas', fields: [['pixKey', 'Chave PIX'], ['pixHolder', 'Nome do titular'], ['bank', 'Dados bancários']] },
]
