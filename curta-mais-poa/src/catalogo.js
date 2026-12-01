import { eventos } from './eventos'
import { PREF } from './organizador'

export const CATEGORIAS = [
  { id: 'para-voce', nome: 'Para você', ic: '✨' },
  { id: 'turismo', nome: 'Turismo', ic: '🗺️', subs: ['Pontos turísticos', 'Pôr do sol'] },
  { id: 'comercio', nome: 'Comércio', ic: '🛍️', subs: ['Mercados e feiras', 'Shoppings'] },
  { id: 'gastronomia', nome: 'Gastronomia', ic: '🍽️', subs: ['Cafés', 'Churrasco', 'Mercados'] },
  { id: 'diversao', nome: 'Diversão', ic: '🎉', subs: ['Bares', 'Vida noturna'] },
  { id: 'musica', nome: 'Música', ic: '🎵', subs: ['Ao vivo', 'Teatros'] },
  { id: 'cultura', nome: 'Cultura', ic: '🎭', subs: ['Museus e arte', 'Casas de cultura', 'Teatros'] },
  { id: 'cinema', nome: 'Cinema', ic: '🎬', subs: [] },
  { id: 'esportes', nome: 'Esportes', ic: '⚽', subs: ['Estádios'] },
  { id: 'eventos', nome: 'Eventos', ic: '📅', subs: ['Feiras', 'Recorrentes'] },
  { id: 'natureza', nome: 'Natureza', ic: '🌳', subs: ['Parques', 'Orla'] },
  { id: 'passeios', nome: 'Passeios', ic: '⛵', subs: ['Passeios de barco', 'A pé'] },
  { id: 'servicos', nome: 'Serviços', ic: '🧰', subs: [] },
]
export const FILTROS = [
  { id: 'perto', nome: 'Perto de mim', ic: '📍' }, { id: 'hoje', nome: 'Hoje' }, { id: 'amanha', nome: 'Amanhã' },
  { id: 'fds', nome: 'Este fim de semana' }, { id: 'gratis', nome: 'Gratuitos' }, { id: 'pago', nome: 'Pagos' },
  { id: 'populares', nome: 'Mais populares' }, { id: 'avaliados', nome: 'Melhor avaliados' }, { id: 'familia', nome: 'Para famílias' },
  { id: 'arlivre', nome: 'Ao ar livre' }, { id: 'acessivel', nome: 'Acessíveis' }, { id: 'fav', nome: 'Favoritos', ic: '❤️' },
]

// Dados do catálogo de EXEMPLO (dias: 0=domingo … 6=sábado; null = programação variável).
// Campos null = informação ainda não verificada (o app mostra "Consulte").
const TODOS = [0, 1, 2, 3, 4, 5, 6]
const META = {
  gasometro: { categorias: ['turismo', 'cultura', 'natureza'], subs: ['Pôr do sol', 'Pontos turísticos', 'Casas de cultura'], dias: TODOS, bairro: 'Centro Histórico', endereco: 'Av. Presidente João Goulart, 551', gratuito: true, familia: true, arLivre: true, destaque: true },
  orla: { categorias: ['natureza', 'turismo', 'passeios'], subs: ['Orla', 'Pôr do sol', 'A pé'], dias: TODOS, bairro: 'Praia de Belas', endereco: 'Av. Edvaldo Pereira Paiva', gratuito: true, familia: true, arLivre: true, destaque: true },
  mercado: { categorias: ['comercio', 'gastronomia', 'turismo'], subs: ['Mercados e feiras', 'Mercados', 'Pontos turísticos'], dias: [1, 2, 3, 4, 5, 6], bairro: 'Centro Histórico', endereco: 'Largo Glênio Peres', gratuito: true, familia: true, destaque: true },
  quarto: { categorias: ['gastronomia', 'diversao'], subs: ['Churrasco', 'Bares'], dias: TODOS, bairro: 'Floresta / São Geraldo', endereco: 'Av. Farrapos e arredores', gratuito: null },
  moinhos: { categorias: ['gastronomia', 'natureza'], subs: ['Cafés', 'Parques'], dias: TODOS, bairro: 'Moinhos de Vento', endereco: 'Parcão e arredores', gratuito: null, familia: true, arLivre: true },
  redencao: { categorias: ['natureza', 'turismo', 'eventos'], subs: ['Parques', 'Pontos turísticos'], dias: TODOS, bairro: 'Farroupilha', endereco: 'Av. José Bonifácio', gratuito: true, familia: true, arLivre: true, destaque: true },
  brique: { categorias: ['comercio', 'eventos', 'cultura'], subs: ['Mercados e feiras', 'Feiras', 'Recorrentes'], dias: [0], bairro: 'Bom Fim', endereco: 'Av. José Bonifácio', gratuito: true, familia: true, arLivre: true, destaque: true },
  mario: { categorias: ['cultura', 'turismo'], subs: ['Casas de cultura', 'Museus e arte'], dias: [0, 2, 3, 4, 5, 6], bairro: 'Centro Histórico', endereco: 'Rua dos Andradas, 736', gratuito: true, familia: true },
  iber: { categorias: ['cultura', 'turismo'], subs: ['Museus e arte', 'Pontos turísticos'], dias: null, bairro: 'Cristal', endereco: 'Av. Padre Cacique, 2000', gratuito: null, destaque: true },
  cidadebaixa: { categorias: ['diversao', 'musica', 'gastronomia'], subs: ['Bares', 'Vida noturna', 'Ao vivo'], dias: [4, 5, 6], bairro: 'Cidade Baixa', endereco: 'Rua José do Patrocínio e arredores', gratuito: null },
}
eventos.forEach((e) => Object.assign(e, { fonte: 'Catálogo de exemplo', status: 'ativo', atualizadoEm: '2026-11-30', acessivel: null, avaliacao: null, imagem: null }, META[e.id]))

const extra = (o) => ({ fonte: 'Catálogo de exemplo', status: 'ativo', atualizadoEm: '2026-11-30', acessivel: null, avaliacao: null, imagem: null, familia: false, arLivre: false, destaque: false, ...o })
export const catalogo = [
  ...eventos,
  extra({ id: 'theatro', titulo: 'Theatro São Pedro', categorias: ['cultura', 'musica', 'turismo'], subs: ['Teatros', 'Ao vivo'], local: 'Praça Marechal Deodoro', bairro: 'Centro Histórico', endereco: 'Praça Marechal Deodoro, Centro Histórico', quando: 'Conforme a programação', dias: null, desc: 'Teatro histórico da cidade, com espetáculos, música e visitas. Consulte a programação oficial.', gratuito: false, destaque: true, lat: -30.0308, lng: -51.2298 }),
  extra({ id: 'beirario', titulo: 'Estádio Beira-Rio', categorias: ['esportes', 'turismo'], subs: ['Estádios'], local: 'Av. Padre Cacique, 891', bairro: 'Menino Deus', endereco: 'Av. Padre Cacique, 891', quando: 'Dias de jogo', dias: null, desc: 'Casa do Internacional, à beira do Guaíba. Confira calendário de jogos e visitas.', gratuito: false, lat: -30.0655, lng: -51.2358 }),
  extra({ id: 'arena', titulo: 'Arena do Grêmio', categorias: ['esportes'], subs: ['Estádios'], local: 'Av. Padre Leopoldo Brentano, 110', bairro: 'Humaitá', endereco: 'Av. Padre Leopoldo Brentano, 110', quando: 'Dias de jogo', dias: null, desc: 'Casa do Grêmio. Confira calendário de jogos e visitas.', gratuito: false, lat: -29.9740, lng: -51.1940 }),
  extra({ id: 'iguatemi', titulo: 'Shopping Iguatemi', categorias: ['comercio', 'gastronomia', 'diversao'], subs: ['Shoppings'], local: 'Av. João Wallig, 1800', bairro: 'Passo d’Areia', endereco: 'Av. João Wallig, 1800', quando: 'Todos os dias', dias: TODOS, desc: 'Compras, alimentação e lazer em um só lugar. Confira os horários no site oficial.', gratuito: null, familia: true, lat: -30.0233, lng: -51.1668 }),
  extra({ id: 'barco', titulo: 'Passeio de barco no Guaíba', categorias: ['passeios', 'turismo', 'natureza'], subs: ['Passeios de barco'], local: 'Embarque na orla central', bairro: 'Centro Histórico', endereco: 'Confirme o ponto de embarque com o operador', quando: 'Consulte os horários', dias: null, desc: 'Passeios pelo Guaíba para ver a cidade e o pôr do sol da água. Confirme horários e valores com o operador.', gratuito: false, familia: true, arLivre: true, lat: -30.0300, lng: -51.2335 }),
]

const rad = Math.PI / 180
export const km = (a, b) => 6371 * 2 * Math.asin(Math.sqrt(Math.sin(((b[0] - a[0]) * rad) / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(((b[1] - a[1]) * rad) / 2) ** 2))
export const noDia = (e, d) => Array.isArray(e.dias) && e.dias.includes(d)
export const precoRotulo = (e) => (e.gratuito === true ? 'Gratuito' : e.gratuito === false ? 'Pago' : 'Consulte')
export const catDe = (e) => CATEGORIAS.find((c) => c.id === e.categorias[0])

function pontuar(e, { selecoes, perfil }) {
  let s = 0
  if ((selecoes[e.tema] || []).includes(e.titulo)) s += 4; else if (selecoes[e.tema]) s += 2
  const i = (PREF[perfil] || []).indexOf(e.tema); if (i >= 0) s += 6 - i
  if (e.destaque) s += 2
  if (e._km != null) s += Math.max(0, 3 - e._km)
  return s
}
export function filtrar(lista, { cat, sub, fil, pos, favs, selecoes, perfil }) {
  const hoje = new Date().getDay(), amanha = (hoje + 1) % 7
  let r = lista.map((e) => ({ ...e, _km: pos ? km(pos, [e.lat, e.lng]) : null }))
  if (cat !== 'para-voce') r = r.filter((e) => e.categorias.includes(cat))
  if (sub) r = r.filter((e) => e.subs.includes(sub))
  const tem = (f) => fil.includes(f)
  if (tem('hoje')) r = r.filter((e) => noDia(e, hoje))
  if (tem('amanha')) r = r.filter((e) => noDia(e, amanha))
  if (tem('fds')) r = r.filter((e) => noDia(e, 6) || noDia(e, 0))
  if (tem('gratis')) r = r.filter((e) => e.gratuito === true)
  if (tem('pago')) r = r.filter((e) => e.gratuito === false)
  if (tem('familia')) r = r.filter((e) => e.familia)
  if (tem('arlivre')) r = r.filter((e) => e.arLivre)
  if (tem('acessivel')) r = r.filter((e) => e.acessivel === true)
  if (tem('fav')) r = r.filter((e) => favs.includes(e.id))
  if (tem('perto')) r = r.filter((e) => e._km != null && e._km <= 5)
  const pop = (e) => (e.destaque ? 10 : 0) + (favs.includes(e.id) ? 1 : 0)
  if (tem('perto')) r.sort((a, b) => a._km - b._km)
  else if (tem('populares')) r.sort((a, b) => pop(b) - pop(a))
  else r.sort((a, b) => pontuar(b, { selecoes, perfil }) - pontuar(a, { selecoes, perfil }))
  return r
}
