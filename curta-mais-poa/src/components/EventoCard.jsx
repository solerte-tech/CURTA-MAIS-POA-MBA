import { catDe, precoRotulo } from '../catalogo'

const GRAD = ['from-laranja to-sol', 'from-tinta to-agua', 'from-agua to-[#6CCBEA]', 'from-laranja to-tinta']
export function Capa({ e, className = 'h-36' }) {
  const i = (catDe(e) ? ['turismo', 'cultura', 'natureza', 'gastronomia'].indexOf(catDe(e).id) : 0)
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${GRAD[Math.max(0, i) % 4]} ${className}`}>
      {e.imagem ? <img src={e.imagem} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" /> : (
        <span className="absolute inset-0 grid place-items-center text-6xl opacity-80" aria-hidden>{catDe(e)?.ic}</span>
      )}
    </div>
  )
}
const Preco = ({ e }) => <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${e.gratuito === true ? 'bg-[#DDF0F6] text-agua' : 'bg-areia-200 text-tinta/80'}`}>{precoRotulo(e)}</span>

export function EventoCard({ e, fav, onFav, onAbrir, onMapa, onShare }) {
  return (
    <article className="rounded-3xl bg-white border border-black/10 shadow-md overflow-hidden animate-enter">
      <button onClick={() => onAbrir(e)} className="block w-full text-left relative" aria-label={`Abrir ${e.titulo}`}>
        <Capa e={e} />
        <span className="absolute left-3 bottom-3 rounded-full bg-white/95 text-xs font-bold px-3 py-1">{catDe(e)?.ic} {catDe(e)?.nome}</span>
      </button>
      <button aria-label={fav ? 'Remover dos favoritos' : 'Favoritar'} aria-pressed={fav} onClick={() => onFav(e.id)} className="absolute right-3 top-3 w-10 h-10 rounded-full bg-white/95 shadow text-xl active:scale-90 transition">{fav ? '❤️' : '🤍'}</button>
      <div className="p-4">
        <h3 className="font-extrabold text-lg leading-tight">{e.titulo}</h3>
        <p className="text-sm text-tinta/70 mt-1">📍 {e.bairro}{e._km != null ? ` · ${e._km.toFixed(1).replace('.', ',')} km` : ''}</p>
        <p className="text-sm text-tinta/70">🕒 {e.quando}</p>
        <div className="flex items-center gap-2 mt-3"><Preco e={e} />{e.familia && <span className="rounded-full bg-areia-200 px-2.5 py-1 text-xs font-bold">👨‍👩‍👧 Família</span>}</div>
        <div className="grid grid-cols-[1fr_auto_auto] gap-2 mt-3">
          <button onClick={() => onAbrir(e)} className="rounded-2xl py-3 font-bold text-white bg-gradient-to-r from-laranja to-[#F28A3D] active:scale-95 transition">Detalhes</button>
          <button aria-label="Ver localização no mapa" onClick={() => onMapa(e)} className="w-12 rounded-2xl bg-areia-200 text-xl active:scale-90 transition">📍</button>
          <button aria-label="Compartilhar" onClick={() => onShare(e)} className="w-12 rounded-2xl bg-areia-200 text-xl active:scale-90 transition">↗</button>
        </div>
      </div>
    </article>
  )
}

export function MiniCard({ e, onAbrir }) {
  return (
    <button onClick={() => onAbrir(e)} className="shrink-0 w-48 text-left rounded-2xl bg-white border border-black/10 shadow-md overflow-hidden active:scale-95 transition">
      <Capa e={e} className="h-24" />
      <div className="p-3"><p className="font-bold text-sm leading-tight">{e.titulo}</p><p className="text-xs text-tinta/70 mt-1">{e.bairro}{e._km != null ? ` · ${e._km.toFixed(1).replace('.', ',')} km` : ''}</p></div>
    </button>
  )
}
