// Arquitetura de conectores de eventos. Cada fonte é independente; só as "ativas" são consultadas.
// NENHUMA integração externa foi verificada/autorizada nesta etapa: ver INTEGRACOES.md.
import { catalogo } from './catalogo'

const pendente = (id, nome, requer) => ({ id, nome, estado: 'pendente', requer, buscar: null })
export const CONECTORES = [
  { id: 'local', nome: 'Catálogo local (exemplo)', estado: 'ativo', requer: 'nada', buscar: async () => catalogo },
  pendente('sympla', 'Sympla', 'verificar API oficial e autorização'),
  pendente('eventim', 'Eventim', 'verificar parceria/API'),
  pendente('ticketmaster', 'Ticketmaster', 'verificar API e cobertura no Brasil + chave'),
  pendente('ingresse', 'Ingresse', 'verificar parceria/API'),
  pendente('destinopoa', 'Destino POA', 'verificar feed/RSS ou parceria'),
  pendente('agendapoa', 'Agenda Porto Alegre / Secretaria da Cultura', 'verificar calendário aberto ou RSS'),
  pendente('cultura', 'Theatro São Pedro · Casa de Cultura Mario Quintana · Fundação Iberê · Sesc RS', 'verificar agendas/feeds de cada instituição'),
  pendente('esportes', 'Grêmio · Internacional', 'verificar calendário oficial'),
  pendente('cinema', 'Cinemark · GNC Cinemas', 'verificar programação autorizada'),
]

const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '')
export const chaveDuplicidade = (e) => `${norm(e.titulo)}|${(e.inicio || '').slice(0, 10)}|${e.lat.toFixed(3)},${e.lng.toFixed(3)}`
export function deduplicar(lista) { const vistos = new Map(); lista.forEach((e) => { const k = chaveDuplicidade(e); if (!vistos.has(k)) vistos.set(k, e) }); return [...vistos.values()] }
export function expirar(lista, agora = new Date()) { return lista.map((e) => (e.fim && new Date(e.fim) < agora ? { ...e, status: 'expirado' } : e)) }

export async function sincronizar() {
  const relatorio = []; let todos = []
  for (const c of CONECTORES) {
    if (c.estado !== 'ativo' || !c.buscar) { relatorio.push({ id: c.id, nome: c.nome, estado: c.estado, nota: c.requer }); continue }
    try { const r = await c.buscar(); todos = todos.concat(r); relatorio.push({ id: c.id, nome: c.nome, estado: 'ok', total: r.length }) }
    catch (erro) { relatorio.push({ id: c.id, nome: c.nome, estado: 'erro', nota: String(erro) }) }
  }
  return { eventos: expirar(deduplicar(todos)).filter((e) => e.status !== 'expirado'), relatorio }
}
