// [campo, rótulo, tipo]
export const sections = [
  { key: 'titles', title: 'Textos da seção', fields: [
    ['eyebrow', 'Etiqueta acima do título'], ['title', 'Título (use *asteriscos* na palavra em letra cursiva)'], ['subtitle', 'Subtítulo (vazio = sem subtítulo)'] ] },
  { key: 'church', title: 'Igreja e contato', fields: [
    ['heroTitle', 'Título grande do topo'], ['heroHighlight', 'Título grande, parte laranja'],
    ['tagline', 'Frase abaixo do título'], ['name', 'Nome curto'], ['fullName', 'Nome completo'],
    ['address', 'Endereço'], ['mapsQuery', 'Endereço usado no mapa'],
    ['whatsapp', 'WhatsApp (só números, com 55 e DDD)'], ['whatsappLabel', 'WhatsApp como aparece'],
    ['instagram', 'Link do Instagram'], ['youtube', 'Link do YouTube'], ['youtubeChannelId', 'ID do canal (começa com UC)'],
    ['logo', 'Logo clara (topo e rodapé, fundo escuro)', 'image'], ['logoEscura', 'Logo escura (menu branco, opcional)', 'image'], ['heroImage', 'Foto do topo', 'image'] ] },
  { key: 'congregations', title: 'Congregações (além da sede, que se chama Sede)', list: true, fields: [['name', 'Nome'], ['address', 'Endereço (opcional)']] },
  { key: 'services', title: 'Modelo semanal (serve para gerar o ano)', list: true, fields: [
    ['name', 'Nome'], ['congregation', 'Congregação', 'cong'], ['day', 'Dia da semana', 'day'], ['dayName', 'Texto do dia (ex.: 2º sábado do mês)'],
    ['time', 'Horário', 'time'], ['note', 'Descrição'], ['nth', 'Semanas do mês (nenhuma = toda semana)', 'weeks'],
    ['highlight', 'Destacar', 'check'] ] },
  { key: 'servicesNote', title: 'Aviso abaixo dos cultos' },
  { key: 'events', title: 'Eventos', list: true, fields: [
    ['title', 'Título'], ['date', 'Data', 'date'], ['time', 'Horário (opcional; sem horário vira evento de dia inteiro)', 'time'], ['place', 'Local'], ['desc', 'Descrição'], ['image', 'Banner', 'image'] ] },
  { key: 'ministries', title: 'Ministérios', list: true, fields: [['name', 'Nome'], ['desc', 'Descrição'], ['image', 'Foto', 'image']] },
  { key: 'beliefs', title: 'Em que cremos', list: true, fields: [['title', 'Título'], ['text', 'Texto']] },
  { key: 'gallery', title: 'Galeria de fotos', list: true, fields: [['image', 'Foto', 'image'], ['caption', 'Legenda']] },
  { key: 'giving', title: 'Dízimos e ofertas', fields: [['pixKey', 'Chave PIX'], ['pixHolder', 'Nome do titular'], ['bank', 'Dados bancários']] },
]
