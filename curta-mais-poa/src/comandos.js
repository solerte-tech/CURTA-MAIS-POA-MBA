// Converte o que a pessoa falou em uma ação do app.
export const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim()
const regras = [
  [/\b(inicio|comeco|home)\b/, { acao: 'ir', aba: 'inicio' }],
  [/\bvirtual\b|turismo/, { acao: 'modo', valor: 'virtual' }],
  [/tempo real/, { acao: 'modo', valor: 'real' }],
  [/\ba pe\b|caminh/, { acao: 'mobilidade', id: 'foot' }],
  [/carro/, { acao: 'mobilidade', id: 'car' }],
  [/uber|taxi/, { acao: 'mobilidade', id: 'uber' }],
  [/patinete/, { acao: 'mobilidade', id: 'scooter' }],
  [/bike|bicicleta/, { acao: 'mobilidade', id: 'bike' }],
  [/organiz/, { acao: 'organizar' }],
  [/roteiro/, { acao: 'ir', aba: 'roteiro' }],
  [/explor|abrir (o )?mapa|mapa vivo/, { acao: 'explorar' }],
  [/satelite/, { acao: 'satelite' }],
  [/\bmapa\b|onde fica/, { acao: 'ir', aba: 'mapa' }],
  [/evento|agenda|programacao/, { acao: 'ir', aba: 'eventos' }],
  [/aument|maior|ampli|zoom/, { acao: 'zoom', delta: 1 }],
  [/diminu|menor|reduz/, { acao: 'zoom', delta: -1 }],
  [/\bso eu\b|sozinh/, { acao: 'perfil', id: 'solo' }],
  [/a dois|casal|namorad|esposa|marido/, { acao: 'perfil', id: 'casal' }],
  [/familia|filhos|crianca/, { acao: 'perfil', id: 'familia' }],
  [/galera|amigos|turma/, { acao: 'perfil', id: 'galera' }],
  [/\bpet\b|cachorr|\bcao\b/, { acao: 'perfil', id: 'pet' }],
  [/correria|pressa|rapido/, { acao: 'perfil', id: 'correria' }],
  [/orla|por do sol/, { acao: 'tema', id: 'orla' }],
  [/gastronomia|cafe|comer|comida|churrasc/, { acao: 'tema', id: 'gastro' }],
  [/parque|natureza|verde/, { acao: 'tema', id: 'parques' }],
  [/cultura|historia|museu/, { acao: 'tema', id: 'cultura' }],
  [/noite|agito|\bbares?\b/, { acao: 'tema', id: 'noite' }],
  [/compras|feira|comprar/, { acao: 'tema', id: 'compras' }],
  [/todos|tudo/, { acao: 'marcarTodos' }],
  [/\bnao\b|dispenso|sem ajuda/, { acao: 'ajuda', valor: false }],
  [/\bsim\b|preciso|quero ajuda|ajuda/, { acao: 'ajuda', valor: true }],
  [/voltar|volta|anterior/, { acao: 'voltar' }],
  [/avanca|proxim|continu|confirm|conclu|seguir/, { acao: 'avancar' }],
  [/\bler\b|repet|de novo|o que tem/, { acao: 'ler' }],
]
export function interpretar(texto) {
  const t = norm(texto)
  const r = regras.find(([re]) => re.test(t))
  return r ? r[1] : null
}
