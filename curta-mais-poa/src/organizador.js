import { eventos } from './eventos'
export const PREF = {
  solo: ['orla', 'cultura', 'gastro', 'parques', 'compras', 'noite'],
  casal: ['orla', 'gastro', 'noite', 'cultura', 'parques'],
  familia: ['parques', 'cultura', 'orla', 'gastro', 'compras'],
  galera: ['noite', 'gastro', 'compras', 'orla', 'cultura'],
  pet: ['parques', 'orla', 'gastro'],
  correria: ['orla', 'gastro', 'cultura'],
}
// Monta dias com manhã / tarde / noite de acordo com o perfil e os lugares escolhidos.
export function organizar(perfil, selecoes, viagem) {
  const p = perfil || 'solo'
  const noites = viagem.chegada && viagem.saida ? Math.round((new Date(viagem.saida) - new Date(viagem.chegada)) / 864e5) : null
  const dias = Math.min(4, Math.max(1, noites !== null && noites >= 0 ? noites + 1 : p === 'correria' ? 1 : 2))
  const slots = p === 'familia' || p === 'pet' || p === 'correria' ? ['manha', 'tarde'] : ['manha', 'tarde', 'noite']
  const rank = (e) => { const i = PREF[p].indexOf(e.tema); return i < 0 ? 99 : i }
  const esc = eventos.filter((e) => (selecoes[e.tema] || []).includes(e.titulo))
  const ordem = [...esc, ...eventos.filter((e) => !esc.includes(e)).sort((a, b) => rank(a) - rank(b))]
    .filter((e) => slots.includes(e.periodo) || esc.includes(e))
  const usados = new Set(), plano = []
  for (let n = 1; n <= dias; n++) {
    const dia = { n }
    slots.forEach((s) => {
      const e = ordem.find((x) => !usados.has(x.id) && x.periodo === s) || ordem.find((x) => !usados.has(x.id))
      dia[s] = e || null
      if (e) usados.add(e.id)
    })
    if (slots.some((s) => dia[s])) plano.push(dia)
  }
  return plano
}
