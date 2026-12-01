// AGENDA DE EXEMPLO: troque pelos eventos reais do seu mapa (POALIVEMAP).
// "titulo" igual às opções de src/data.js faz o evento entrar direto no Roteiro.
export const eventos = [
  { id: 'gasometro', periodo: 'tarde', titulo: 'Gasômetro na Orla', tema: 'orla', local: 'Usina do Gasômetro', quando: 'Todos os dias, no fim da tarde', desc: 'O pôr do sol mais famoso da cidade, com vista para o Guaíba.', lat: -30.0349, lng: -51.2433 },
  { id: 'orla', periodo: 'manha', titulo: 'Orla do Guaíba', tema: 'orla', local: 'Orla Moacyr Scliar', quando: 'Todos os dias', desc: 'Caminhada, bicicleta e chimarrão à beira do rio.', lat: -30.0470, lng: -51.2360 },
  { id: 'mercado', periodo: 'manha', titulo: 'Mercado Público', tema: 'gastro', local: 'Centro Histórico', quando: 'Segunda a sábado', desc: 'Sabores gaúchos, cafés e o tradicional Bar do Beto.', lat: -30.0286, lng: -51.2282 },
  { id: 'quarto', periodo: 'noite', titulo: 'Churrascarias no Quarto Distrito', tema: 'gastro', local: 'Quarto Distrito', quando: 'Almoço e jantar', desc: 'Bairro em transformação, com boa carne e cervejarias.', lat: -30.0150, lng: -51.2100 },
  { id: 'moinhos', periodo: 'tarde', titulo: 'Cafés no Moinhos de Vento', tema: 'gastro', local: 'Parcão e arredores', quando: 'Todos os dias', desc: 'Cafés charmosos e caminhada ao redor do Parcão.', lat: -30.0258, lng: -51.2025 },
  { id: 'redencao', periodo: 'manha', titulo: 'Parque da Redenção', tema: 'parques', local: 'Parque Farroupilha', quando: 'Todos os dias', desc: 'O pulmão verde da cidade: lago, sombra e chimarrão.', lat: -30.0372, lng: -51.2188 },
  { id: 'brique', periodo: 'manha', titulo: 'Brique da Redenção', tema: 'compras', local: 'Av. José Bonifácio', quando: 'Domingos, de manhã', desc: 'Feira de antiguidades, artesanato e música ao ar livre.', lat: -30.0385, lng: -51.2165 },
  { id: 'mario', periodo: 'tarde', titulo: 'Casa de Cultura Mario Quintana', tema: 'cultura', local: 'Centro Histórico', quando: 'Terça a domingo', desc: 'Exposições, cinema e o café no último andar.', lat: -30.0307, lng: -51.2326 },
  { id: 'iber', periodo: 'tarde', titulo: 'Fundação Iberê', tema: 'cultura', local: 'Av. Padre Cacique', quando: 'Consulte a programação', desc: 'Arquitetura premiada e arte à beira do Guaíba.', lat: -30.0645, lng: -51.2380 },
  { id: 'cidadebaixa', periodo: 'noite', titulo: 'Bares da Cidade Baixa', tema: 'noite', local: 'Rua José do Patrocínio', quando: 'Noites de quinta a sábado', desc: 'Bares, música ao vivo e muita gente animada.', lat: -30.0405, lng: -51.2232 },
]

// Ordena as paradas pelo caminho mais curto (vizinho mais próximo), começando pela mais a oeste.
export function ordenar(lista) {
  const resto = [...lista].sort((a, b) => a.lng - b.lng)
  let atual = resto.shift()
  const r = atual ? [atual] : []
  while (resto.length) {
    let bi = 0, bd = Infinity
    resto.forEach((e, i) => { const d = (e.lat - atual.lat) ** 2 + (e.lng - atual.lng) ** 2; if (d < bd) { bd = d; bi = i } })
    atual = resto.splice(bi, 1)[0]; r.push(atual)
  }
  return r
}
