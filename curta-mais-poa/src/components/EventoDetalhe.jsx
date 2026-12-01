import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { catalogo, catDe, km, precoRotulo } from '../catalogo'
import { temas } from '../data'
import { Capa, MiniCard } from './EventoCard'
import Botao from './Botao'

function MiniMapa({ e }) {
  const el = useRef(null)
  useEffect(() => {
    const m = L.map(el.current, { zoomControl: false, scrollWheelZoom: false }).setView([e.lat, e.lng], 15)
    m.attributionControl.setPrefix(false)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastered/voyager/{z}/{x}/{y}{r}.png', { maxZoom: 19, attribution: '© OpenStreetMap · © CARTO' }).addTo(m)
    L.marker([e.lat, e.lng], { icon: L.divIcon({ className: '', html: '<span class="evt"></span>', iconSize: [30, 30], iconAnchor: [15, 15] }) }).addTo(m)
    return () => m.remove()
  }, [e.id])
  return <div ref={el} className="h-44 rounded-2xl overflow-hidden isolate bg-mar-100" />
}
const Bloco = ({ t, children }) => <section className="mt-5"><h2 className="font-extrabold text-lg mb-2">{t}</h2>{children}</section>

export default function EventoDetalhe({ e, fav, onFav, onVoltar, onMapa, onShare, onAbrir, selecoes, setSelecoes }) {
  const rel = catalogo.filter((x) => x.id !== e.id && x.categorias.some((c) => e.categorias.includes(c))).slice(0, 5)
  const prox = catalogo.filter((x) => x.id !== e.id && km([e.lat, e.lng], [x.lat, x.lng]) <= 2.5).map((x) => ({ ...x, _km: km([e.lat, e.lng], [x.lat, x.lng]) })).sort((a, b) => a._km - b._km).slice(0, 5)
  const no = e.tema && (selecoes[e.tema] || []).includes(e.titulo)
  const roteiro = () => setSelecoes((s) => { const l = s[e.tema] || [], n = no ? l.filter((x) => x !== e.titulo) : [...l, e.titulo]; const { [e.tema]: _, ...r } = s; return n.length ? { ...r, [e.tema]: n } : r })
  const rota = `https://www.google.com/maps/dir/?api=1&destination=${e.lat},${e.lng}`
  return (
    <div className="animate-enter pb-6">
      <div className="relative">
        <Capa e={e} className="h-52" />
        <button onClick={onVoltar} className="absolute left-3 top-3 rounded-full bg-white/95 shadow px-4 py-2 font-bold text-sm active:scale-95 transition">‹ Voltar</button>
        <button aria-label={fav ? 'Remover dos favoritos' : 'Favoritar'} aria-pressed={fav} onClick={() => onFav(e.id)} className="absolute right-3 top-3 w-11 h-11 rounded-full bg-white/95 shadow text-xl active:scale-90 transition">{fav ? '❤️' : '🤍'}</button>
      </div>
      <div className="px-5">
        <div className="flex flex-wrap gap-2 mt-4">{e.categorias.map((c) => <span key={c} className="rounded-full bg-laranja-100 text-laranja-700 text-xs font-bold px-3 py-1">{catDe({ categorias: [c] }).ic} {catDe({ categorias: [c] }).nome}</span>)}</div>
        <h1 className="text-[1.7rem] leading-tight font-extrabold mt-2">{e.titulo}</h1>
        <p className="text-tinta/70 mt-1">{e.bairro} · {precoRotulo(e)}{e._km != null ? ` · ${e._km.toFixed(1).replace('.', ',')} km` : ''}</p>
        <div className="grid grid-cols-[1fr_auto] gap-2 mt-4">
          {e.tema ? <Botao onClick={roteiro}>{no ? '✓ No seu roteiro (remover)' : '+ Adicionar ao roteiro'}</Botao> : <Botao onClick={() => onMapa(e)}>📍 Ver no mapa</Botao>}
          <button aria-label="Compartilhar" onClick={() => onShare(e)} className="w-14 rounded-2xl bg-areia-200 text-xl active:scale-90 transition">↗</button>
        </div>
        <Bloco t="Sobre"><p className="text-tinta/90">{e.desc}</p></Bloco>
        <Bloco t="Quando"><p>🕒 {e.quando}</p></Bloco>
        <Bloco t="Onde">
          <p className="mb-2">📍 {e.endereco}</p>
          <MiniMapa e={e} />
          <div className="grid grid-cols-2 gap-2 mt-2">
            <a href={rota} target="_blank" rel="noreferrer" className="text-center rounded-2xl py-3 font-bold border-2 border-[#6CCBEA] active:scale-95 transition">Abrir rota</a>
            <button onClick={() => onMapa(e)} className="rounded-2xl py-3 font-bold bg-tinta text-white active:scale-95 transition">Ver no mapa do app</button>
          </div>
        </Bloco>
        <Bloco t="Galeria e contatos">
          <div className="rounded-2xl bg-areia-200 p-4 text-sm text-tinta/80">📷 Fotos, vídeos, contato, site, Instagram e ingressos oficiais aparecem aqui quando o estabelecimento ou o organizador completar o perfil. Informações em verificação.</div>
        </Bloco>
        {prox.length > 0 && <Bloco t="Atrações próximas"><div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5">{prox.map((x) => <MiniCard key={x.id} e={x} onAbrir={onAbrir} />)}</div></Bloco>}
        {rel.length > 0 && <Bloco t="Relacionados"><div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5">{rel.map((x) => <MiniCard key={x.id} e={x} onAbrir={onAbrir} />)}</div></Bloco>}
        <p className="text-xs text-tinta/50 mt-6">Fonte: {e.fonte} · Atualizado em {e.atualizadoEm.split('-').reverse().join('/')} · Confirme antes de ir.</p>
      </div>
    </div>
  )
}
