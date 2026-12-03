import { useEffect, useMemo, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { catalogo } from '../catalogo'
import { temas } from '../data'
import { useClima, icone } from './Clima'
import Botao from './Botao'

export const MOBILIDADE = [
  { id: 'foot', nome: 'A pé', ic: '🚶', perfil: 'foot' },
  { id: 'car', nome: 'Carro', ic: '🚗', perfil: 'car' },
  { id: 'uber', nome: 'Uber', ic: '🚖', perfil: 'car' },
  { id: 'scooter', nome: 'Patinete', ic: '🛴', perfil: 'bike' },
  { id: 'bike', nome: 'Bike', ic: '🚲', perfil: 'bike' },
]
const VEL = { foot: 1.4, car: 8, uber: 8, scooter: 5, bike: 4 }       // m/s (rota aproximada)
const FATOR = { foot: 0.55, car: 1, uber: 1, scooter: 0.85, bike: 0.7 } // velocidade do passeio virtual
const API = {
  car: ['https://routing.openstreetmap.de/routed-car/route/v1/driving', 'https://router.project-osrm.org/route/v1/driving'],
  foot: ['https://routing.openstreetmap.de/routed-foot/route/v1/foot'],
  bike: ['https://routing.openstreetmap.de/routed-bike/route/v1/bike'],
}
// Mapas de ruas sem chave de API: OpenStreetMap (principal) e Esri Street (reserva automática).
const BASES = [
  ['https://tile.openstreetmap.org/{z}/{x}/{y}.png', '© OpenStreetMap'],
  ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', 'Mapa © Esri, OpenStreetMap'],
]
const SAT = ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', 'Imagens © Esri']
const LADO = { left: 'à esquerda', right: 'à direita', 'slight left': 'levemente à esquerda', 'slight right': 'levemente à direita', 'sharp left': 'fechado à esquerda', 'sharp right': 'fechado à direita' }
const pill = 'bg-white rounded-full shadow-lg font-bold transition duration-150 active:scale-95'

const hav = (a, b) => { const t = Math.PI / 180, x = Math.sin(((b[0] - a[0]) * t) / 2) ** 2 + Math.cos(a[0] * t) * Math.cos(b[0] * t) * Math.sin(((b[1] - a[1]) * t) / 2) ** 2; return 12742000 * Math.asin(Math.sqrt(x)) }
const fmtKm = (m) => (m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(1).replace('.', ',')} km`)
const fmtDur = (s) => { const m = Math.max(1, Math.round(s / 60)); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min` }
const instrucao = (s) => {
  const { type, modifier } = s.maneuver, rua = s.name ? ` na ${s.name}` : ''
  if (type === 'arrive') return { seta: '📍', txt: 'Você chegou' }
  if (type === 'roundabout' || type === 'rotary') return { seta: '⟳', txt: `Entre na rotatória${rua}` }
  if (!modifier || modifier === 'straight' || type === 'continue' || type === 'new name') return { seta: '↑', txt: `Siga em frente${rua}` }
  if (modifier === 'uturn') return { seta: '↶', txt: 'Faça o retorno' }
  return { seta: modifier.includes('left') ? '↰' : '↱', txt: `Vire ${LADO[modifier]}${rua}` }
}
const cache = {}
function montar(coords, pts, dur, steps, aprox) {
  const cum = [0]
  for (let i = 1; i < coords.length; i++) cum.push(cum[i - 1] + hav(coords[i - 1], coords[i]))
  const perto = (p) => { let bi = 0, bd = Infinity; coords.forEach((c, i) => { const d = (c[0] - p[0]) ** 2 + (c[1] - p[1]) ** 2; if (d < bd) { bd = d; bi = i } }); return bi }
  return {
    coords, cum, total: cum[cum.length - 1], dur, aprox,
    paradaDist: pts.map((p) => cum[perto(p)]),
    instr: steps.filter((s) => s.maneuver.type !== 'depart').map((s) => ({ d: cum[perto([s.maneuver.location[1], s.maneuver.location[0]])], ...instrucao(s) })),
  }
}
async function buscarRota(perfil, pts) {
  const k = perfil + JSON.stringify(pts)
  if (cache[k]) return cache[k]
  const coords = pts.map((p) => `${p[1]},${p[0]}`).join(';')
  for (const base of API[perfil]) {
    try {
      const r = await fetch(`${base}/${coords}?overview=full&geometries=geojson&steps=true`)
      const j = await r.json()
      if (j.code !== 'Ok') continue
      const rt = j.routes[0]
      return (cache[k] = montar(rt.geometry.coordinates.map((c) => [c[1], c[0]]), pts, rt.duration, rt.legs.flatMap((l) => l.steps), false))
    } catch { /* tenta o próximo servidor */ }
  }
  return (cache[k] = montar(pts, pts, null, [], true))
}

export default function MapaWaze({ foco, paradas, padrao, modo, setModo, mobilidade, setMobilidade, satelite, setSatelite, selecoes, setSelecoes, onRoteiro }) {
  const el = useRef(null), mapa = useRef(null), tiles = useRef(null), linha = useRef(null), feito = useRef(null), veic = useRef(null), grupo = useRef(null), eu = useRef(null)
  const focoRef = useRef(foco)
  const dRef = useRef(0), passou = useRef(new Set())
  const [rota, setRota] = useState(null), [carregando, setCarregando] = useState(false)
  const [tocando, setTocando] = useState(false), [fim, setFim] = useState(false), [vel, setVel] = useState(1), [d, setD] = useState(0)
  const [cartao, setCartao] = useState(null), [emParada, setEmParada] = useState(false)
  const [pos, setPos] = useState(null), [origem, setOrigem] = useState(null), [rodando, setRodando] = useState(false), [msg, setMsg] = useState(''), [min, setMin] = useState(false), [fonte, setFonte] = useState(0)
  const { d: clima } = useClima()
  const mob = MOBILIDADE.find((m) => m.id === mobilidade)
  const real = modo === 'real', off = real && origem ? 1 : 0
  const pts = useMemo(() => [...(real && origem ? [origem] : []), ...paradas.map((p) => [p.lat, p.lng])], [paradas, real, origem])

  const reiniciar = () => { if (!focoRef.current) setCartao(null); dRef.current = 0; passou.current = new Set(); setD(0); setTocando(false); setFim(false); setEmParada(false) }

  useEffect(() => { if (tocando || rodando) setMin(true) }, [tocando, rodando])
  useEffect(() => {
    const m = L.map(el.current, { zoomControl: false }); mapa.current = m
    m.attributionControl.setPrefix(false)
    m.setView([-30.0346, -51.2177], 13)
    grupo.current = L.layerGroup().addTo(m)
    m.on('click', () => setCartao(null))
    const t = setTimeout(() => m.invalidateSize(), 80)
    return () => { clearTimeout(t); m.remove() }
  }, [])
  useEffect(() => {
    const [u, a] = satelite ? SAT : BASES[fonte]
    tiles.current?.remove()
    let erros = 0
    tiles.current = L.tileLayer(u, { maxZoom: 19, attribution: a }).on('tileerror', () => { erros++; if (erros === 6 && !satelite && fonte < BASES.length - 1) setFonte(fonte + 1) }).addTo(mapa.current)
    tiles.current.bringToBack()
  }, [satelite, fonte])
  useEffect(() => {
    grupo.current.clearLayers()
    catalogo.forEach((e) => {
      const n = paradas.findIndex((p) => p.id === e.id) + 1
      const icon = L.divIcon({ className: '', html: `<span class="evt${n ? ' n' : ''}">${n ? `<b>${n}</b>` : ''}</span>`, iconSize: [30, 30], iconAnchor: [15, 15] })
      L.marker([e.lat, e.lng], { icon, title: e.titulo }).addTo(grupo.current).on('click', () => { setCartao(e); setEmParada(false) })
    })
  }, [paradas])
  useEffect(() => { if (!foco || !mapa.current) return; setCartao(foco); setEmParada(false); mapa.current.setView([foco.lat, foco.lng], 16) }, [foco])
  // localização (tempo real)
  useEffect(() => {
    setOrigem(null); setPos(null); setRodando(false)
    if (!real) return
    if (!navigator.geolocation) { setMsg('Localização indisponível neste aparelho.'); return }
    const id = navigator.geolocation.watchPosition(
      (p) => { const ll = [p.coords.latitude, p.coords.longitude]; setPos(ll); setOrigem((o) => o || ll) },
      () => setMsg('Permita a localização no navegador para navegar em tempo real.'), { enableHighAccuracy: true })
    return () => { navigator.geolocation.clearWatch(id); eu.current?.remove(); eu.current = null }
  }, [real])
  useEffect(() => {
    if (!pos || !mapa.current) return
    if (!eu.current) eu.current = L.circleMarker(pos, { radius: 9, color: '#fff', weight: 3, fillColor: '#4285F4', fillOpacity: 1 }).addTo(mapa.current)
    else eu.current.setLatLng(pos)
  }, [pos])
  // rota
  useEffect(() => {
    if (pts.length < 2) { setRota(null); return }
    let vivo = true
    setCarregando(true)
    buscarRota(mob.perfil, pts).then((r) => { if (vivo) { setRota(r); setCarregando(false); reiniciar() } })
    return () => { vivo = false }
  }, [pts, mob.perfil])
  useEffect(() => {
    const m = mapa.current; if (!rota || !m) return
    linha.current?.remove(); feito.current?.remove()
    linha.current = L.layerGroup([L.polyline(rota.coords, { color: '#fff', weight: 11 }), L.polyline(rota.coords, { color: '#1B8DB0', weight: 6, lineCap: 'round', dashArray: rota.aprox ? '1 10' : null })]).addTo(m)
    feito.current = L.polyline([], { color: '#9AA7B4', weight: 6 }).addTo(m)
    if (!focoRef.current) m.fitBounds(L.polyline(rota.coords).getBounds(), { padding: [70, 60] })
  }, [rota])
  useEffect(() => {
    veic.current?.remove(); veic.current = null
    if (modo !== 'virtual' || !rota) return
    veic.current = L.marker(rota.coords[0], { icon: L.divIcon({ className: '', html: `<div class="veic">${mob.ic}</div>`, iconSize: [40, 40], iconAnchor: [20, 20] }), zIndexOffset: 1000 }).addTo(mapa.current)
  }, [rota, mobilidade, modo])

  // passeio virtual
  useEffect(() => {
    if (!tocando || !rota || modo !== 'virtual') return
    const { coords, cum } = rota
    const base = (rota.total / 70) * FATOR[mobilidade]
    const onde = (dist) => {
      let lo = 0, hi = cum.length - 1
      while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (cum[mid] <= dist) lo = mid; else hi = mid }
      const t = Math.min(1, Math.max(0, (dist - cum[lo]) / (cum[hi] - cum[lo] || 1)))
      return { lo, ll: [coords[lo][0] + (coords[hi][0] - coords[lo][0]) * t, coords[lo][1] + (coords[hi][1] - coords[lo][1]) * t] }
    }
    const mover = (nd) => { const { lo, ll } = onde(nd); veic.current?.setLatLng(ll); mapa.current.panTo(ll, { animate: false }); feito.current?.setLatLngs([...coords.slice(0, lo + 1), ll]) }
    if (dRef.current === 0) mapa.current.setView(coords[0], 16, { animate: false })
    let raf, ult = performance.now(), acum = 0
    const passo = (agora) => {
      const dt = Math.min(0.1, (agora - ult) / 1000); ult = agora
      let nd = dRef.current + base * vel * dt
      const i = rota.paradaDist.findIndex((pd, k) => !passou.current.has(k) && nd >= pd - 1)
      if (i >= 0) { passou.current.add(i); nd = Math.max(dRef.current, rota.paradaDist[i]); dRef.current = nd; mover(nd); setD(nd); setCartao(paradas[i - off] || null); setEmParada(true); setTocando(false); return }
      if (nd >= rota.total) { dRef.current = rota.total; mover(rota.total); setD(rota.total); setTocando(false); setFim(true); return }
      dRef.current = nd; mover(nd)
      acum += dt; if (acum > 0.2) { acum = 0; setD(nd) }
      raf = requestAnimationFrame(passo)
    }
    raf = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(raf)
  }, [tocando, vel, rota, mobilidade, modo])
  // progresso em tempo real
  useEffect(() => {
    if (!real || !rota || !pos) return
    let bi = 0, bd = Infinity
    rota.coords.forEach((c, i) => { const q = (c[0] - pos[0]) ** 2 + (c[1] - pos[1]) ** 2; if (q < bd) { bd = q; bi = i } })
    setD(rota.cum[bi])
    if (rodando) mapa.current.panTo(pos)
  }, [pos, rota, rodando, real])

  const dur = rota ? (rota.aprox ? rota.total / VEL[mobilidade] : rota.dur * (mobilidade === 'scooter' ? 15 / 18 : 1)) : 0
  const resta = real ? dur * (1 - (rota ? d / (rota.total || 1) : 0)) : dur
  const chegada = new Date(Date.now() + resta * 1000).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  const prox = rota?.instr.find((s) => s.d > d + 5)
  const navegando = real ? rodando : d > 0 && !fim
  const iNext = rota ? rota.paradaDist.findIndex((x) => x > d + 30) : -1
  const destino = paradas[Math.max(0, (iNext < 0 ? rota?.paradaDist.length - 1 : iNext) - off)] || paradas[0]
  const uber = destino && `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[latitude]=${destino.lat}&dropoff[longitude]=${destino.lng}&dropoff[nickname]=${encodeURIComponent(destino.titulo)}`
  const no = cartao && (selecoes[cartao.tema] || []).includes(cartao.titulo)
  const alternar = () => setSelecoes((s) => { const l = s[cartao.tema] || [], n = no ? l.filter((x) => x !== cartao.titulo) : [...l, cartao.titulo]; const { [cartao.tema]: _, ...r } = s; return n.length ? { ...r, [cartao.tema]: n } : r })
  const centralizar = () => { focoRef.current = null; const m = mapa.current; if (real && pos) m.setView(pos, 16); else if (rota) m.fitBounds(L.polyline(rota.coords).getBounds(), { padding: [70, 60] }) }

  return (
    <section className="flex-1 relative min-h-[calc(100dvh-8.6rem)] isolate bg-mar-100">
      <div ref={el} className="absolute inset-0" />

      <div className="absolute top-2 inset-x-2 z-[1000] flex flex-col gap-2">
        <div className="flex gap-2 items-center">
          <div className={`${pill} px-3 py-2 text-sm shrink-0`}>{clima ? `${icone(clima.current.weather_code)} ${Math.round(clima.current.temperature_2m)}°` : '☀️ --°'}</div>
          <div className={`${pill} flex p-1 flex-1`} role="group" aria-label="Modo do mapa">
            {[['virtual', '🎬 Turismo virtual'], ['real', '📡 Tempo real']].map(([v, t]) => (
              <button key={v} aria-pressed={modo === v} onClick={() => setModo(v)} className={`flex-1 rounded-full py-2 text-xs sm:text-sm transition ${modo === v ? 'bg-gradient-to-r from-laranja to-[#F28A3D] text-white shadow' : 'text-tinta'}`}>{t}</button>
            ))}
          </div>
        </div>
        {navegando && prox && (
          <div className="rounded-2xl bg-gradient-to-r from-tinta to-[#14507A] text-white shadow-xl px-4 py-3 flex items-center gap-4 animate-enter" role="status">
            <span className="text-4xl leading-none w-10 text-center" aria-hidden>{prox.seta}</span>
            <div className="min-w-0"><p className="text-xl font-extrabold leading-tight">{fmtKm(Math.max(0, prox.d - d))}</p><p className="text-sm text-white/85 truncate">{prox.txt}</p></div>
          </div>
        )}
        {msg && <p role="status" className="rounded-xl bg-white shadow-lg px-3 py-2 text-sm font-semibold text-laranja-700">{msg}</p>}
      </div>

      <div className="absolute right-3 top-36 z-[1000] flex flex-col gap-2">
        <button aria-label={satelite ? 'Ver mapa' : 'Ver satélite'} onClick={() => setSatelite(!satelite)} className={`${pill} w-12 h-12 text-xl`}>{satelite ? '🗺️' : '🛰️'}</button>
        <button aria-label="Centralizar" onClick={centralizar} className={`${pill} w-12 h-12 text-xl`}>🎯</button>
        <button aria-label="Aproximar" onClick={() => mapa.current.zoomIn()} className={`${pill} w-12 h-12 text-xl`}>＋</button>
        <button aria-label="Afastar" onClick={() => mapa.current.zoomOut()} className={`${pill} w-12 h-12 text-xl`}>－</button>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-[1000] bg-white rounded-t-3xl shadow-[0_-10px_30px_rgba(0,0,0,.22)] px-4 pt-4 pb-3 animate-enter overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-laranja to-[#6CCBEA]" />
        {cartao ? (
          <div>
            <div className="flex items-start justify-between gap-3">
              <span className="rounded-full bg-laranja-100 text-laranja-700 text-xs font-bold px-3 py-1">{emParada ? '📍 Você chegou aqui' : temas.find((t) => t.id === cartao.tema)?.titulo || 'Porto Alegre'}</span>
              <button aria-label="Fechar" onClick={() => { setCartao(null); setEmParada(false) }} className="w-9 h-9 rounded-full bg-areia-200 font-bold active:scale-90 transition">✕</button>
            </div>
            <h2 className="text-xl font-extrabold mt-2">{cartao.titulo}</h2>
            <p className="text-sm text-tinta/75 mt-1">📍 {cartao.local} · 🕒 {cartao.quando}</p>
            <p className="mt-2 text-tinta/90 text-sm">{cartao.desc}</p>
            {emParada && <Botao className="mt-3" onClick={() => { setCartao(null); setEmParada(false); setTocando(true) }}>▶ Continuar passeio</Botao>}
            {cartao.tema && <Botao variante={emParada ? 'suave' : 'primario'} className="mt-2" onClick={alternar}>{no ? '✓ No seu roteiro (remover)' : '+ Adicionar ao roteiro'}</Botao>}
          </div>
        ) : min ? (
          <div className="flex items-center gap-3">
            <button aria-label="Expandir opções do passeio" onClick={() => setMin(false)} className="flex-1 min-w-0 flex items-center gap-3 text-left active:scale-95 transition">
              <span className="text-3xl" aria-hidden>{mob.ic}</span>
              <span className="min-w-0"><b className="text-xl">{carregando ? '…' : rota ? fmtDur(resta) : '--'}</b><span className="block text-xs text-tinta/70 truncate">{rota ? `${fmtKm(rota.total)} · ${mob.nome}` : 'Calculando…'}</span></span>
              <span className="ml-auto rounded-full bg-laranja-100 text-laranja-700 px-3 py-2 text-xs font-extrabold shrink-0">▲ Opções</span>
            </button>
            {real
              ? <button aria-label={rodando ? 'Parar navegação' : 'Iniciar navegação'} disabled={!rota} onClick={() => setRodando((r) => !r)} className="w-14 h-14 shrink-0 rounded-full bg-gradient-to-r from-laranja to-[#F28A3D] text-white text-2xl shadow-lg active:scale-90 transition disabled:opacity-40">{rodando ? '⏹' : '▶'}</button>
              : <button aria-label={tocando ? 'Pausar' : 'Iniciar passeio'} disabled={!rota} onClick={() => (fim ? (reiniciar(), setTocando(true)) : setTocando((t) => !t))} className="w-14 h-14 shrink-0 rounded-full bg-gradient-to-r from-laranja to-[#F28A3D] text-white text-2xl shadow-lg active:scale-90 transition disabled:opacity-40">{fim ? '↻' : tocando ? '⏸' : '▶'}</button>}
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="font-extrabold">Como você vai?</p>
              <button aria-label="Minimizar painel e ver mais mapa" onClick={() => setMin(true)} className="rounded-full bg-areia-200 px-4 py-2 text-xs font-extrabold active:scale-95 transition">⌄ Minimizar</button>
            </div>
            <div className="grid grid-cols-5 gap-1.5" role="group" aria-label="Como você vai">
              {MOBILIDADE.map((m) => (
                <button key={m.id} aria-pressed={mobilidade === m.id} onClick={() => setMobilidade(m.id)}
                  className={`flex flex-col items-center rounded-2xl py-2 text-[0.7rem] font-bold transition duration-150 active:scale-90 ${mobilidade === m.id ? 'bg-gradient-to-b from-laranja to-[#F28A3D] text-white shadow-md' : 'bg-areia-200 text-tinta'}`}>
                  <span className="text-xl" aria-hidden>{m.ic}</span>{m.nome}
                </button>
              ))}
            </div>
            <div className="flex items-end justify-between mt-3">
              <div>
                <p className="text-3xl font-extrabold leading-none">{carregando ? '…' : rota ? fmtDur(resta) : '--'}</p>
                <p className="text-sm text-tinta/70 mt-1">{rota ? `${fmtKm(rota.total)} · ${paradas.length} paradas${rota.aprox ? ' · rota aproximada' : ''}` : 'Calculando rota…'}</p>
              </div>
              <p className="text-sm font-bold text-laranja-700">Chegada {chegada}</p>
            </div>
            {!real && <div className="h-2 rounded-full bg-areia-200 mt-3"><div className="h-2 rounded-full bg-gradient-to-r from-laranja to-[#6CCBEA]" style={{ width: `${rota ? Math.min(100, (d / rota.total) * 100) : 0}%` }} /></div>}
            {padrao && <p className="text-xs text-tinta/70 mt-2">Roteiro de exemplo com todos os eventos. <button className="underline font-bold text-laranja-600" onClick={onRoteiro}>Montar o meu</button></p>}
            <div className="flex gap-2 mt-3">
              {real ? (
                <Botao className="flex-1" disabled={!rota} onClick={() => { setRodando((r) => !r); if (!rodando && pos) mapa.current.setView(pos, 17) }}>{rodando ? '⏹ Parar navegação' : '▶ Iniciar navegação'}</Botao>
              ) : (
                <>
                  <Botao className="flex-1" disabled={!rota} onClick={() => (fim ? (reiniciar(), setTocando(true)) : setTocando((t) => !t))}>{fim ? '↻ Rever passeio' : tocando ? '⏸ Pausar' : d > 0 ? '▶ Continuar' : '▶ Iniciar passeio virtual'}</Botao>
                  <button aria-label="Velocidade do passeio" onClick={() => setVel((v) => (v === 1 ? 2 : v === 2 ? 4 : 1))} className="w-16 rounded-2xl bg-mar-100 border border-mar font-extrabold active:scale-90 transition">{vel}×</button>
                  <button aria-label="Recomeçar" onClick={() => { reiniciar(); const c = rota?.coords[0]; if (c) { veic.current?.setLatLng(c); feito.current?.setLatLngs([]); mapa.current.setView(c, 15) } }} className="w-14 rounded-2xl bg-areia-200 font-bold active:scale-90 transition">⏹</button>
                </>
              )}
            </div>
            {real && mobilidade === 'uber' && uber && <a href={uber} target="_blank" rel="noreferrer" className="mt-2 block text-center rounded-2xl py-4 font-bold bg-tinta text-white transition active:scale-95">🚖 Abrir o Uber para {destino.titulo}</a>}
          </div>
        )}
      </div>
    </section>
  )
}
