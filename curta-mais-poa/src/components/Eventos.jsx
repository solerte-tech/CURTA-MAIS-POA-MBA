import { useMemo, useState } from 'react'
import { CATEGORIAS, FILTROS, catalogo, filtrar } from '../catalogo'
import { deduplicar, expirar } from '../conectores'
import { perfis } from '../data'
import { useLocal } from '../useLocal'
import { EventoCard, MiniCard } from './EventoCard'
import EventoDetalhe from './EventoDetalhe'
import Botao from './Botao'

const base = expirar(deduplicar(catalogo)).filter((e) => e.status !== 'expirado')

function Secao({ titulo, itens, onAbrir, vazio }) {
  if (!itens.length && !vazio) return null
  return (
    <section className="mt-6">
      <h2 className="font-extrabold text-lg mb-2">{titulo}</h2>
      {itens.length ? <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5">{itens.map((e) => <MiniCard key={e.id} e={e} onAbrir={onAbrir} />)}</div> : vazio}
    </section>
  )
}

export default function Eventos({ selecoes, setSelecoes, perfil, onMapa }) {
  const [cat, setCat] = useState('para-voce')
  const [sub, setSub] = useState(null)
  const [fil, setFil] = useState([])
  const [det, setDet] = useState(null)
  const [pos, setPos] = useState(null)
  const [aviso, setAviso] = useState('')
  const [favs, setFavs] = useLocal('cmp-favoritos', [])
  const c = CATEGORIAS.find((x) => x.id === cat)
  const ctx = { cat, sub, fil, pos, favs, selecoes, perfil }
  const lista = useMemo(() => filtrar(base, ctx), [cat, sub, fil, pos, favs, selecoes, perfil]) // eslint-disable-line
  const geral = useMemo(() => filtrar(base, { ...ctx, cat: 'para-voce', sub: null, fil: [] }), [pos, selecoes, perfil, favs]) // eslint-disable-line
  const hoje = new Date().getDay()

  const avisar = (m) => { setAviso(m); setTimeout(() => setAviso(''), 5000) }
  const pedirLocal = (depois) => {
    if (!navigator.geolocation) return avisar('Localização indisponível neste aparelho.')
    navigator.geolocation.getCurrentPosition((p) => { setPos([p.coords.latitude, p.coords.longitude]); depois && depois() }, () => avisar('Sem acesso à localização. Você pode continuar explorando normalmente.'))
  }
  const alternar = (id) => {
    if (id === 'avaliados') return avisar('Ainda não há avaliações de visitantes. Elas chegam junto com o banco de dados.')
    if (id === 'perto' && !pos && !fil.includes('perto')) return pedirLocal(() => setFil((f) => [...f, 'perto']))
    setFil((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))
  }
  const favoritar = (id) => setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))
  const compartilhar = async (e) => {
    const texto = `${e.titulo} — ${e.bairro}, Porto Alegre. Descubra no Curta Mais Poa!`
    try { if (navigator.share) await navigator.share({ title: e.titulo, text: texto, url: location.href }); else { await navigator.clipboard.writeText(`${texto} ${location.href}`); avisar('Link copiado!') } } catch { /* cancelado */ }
  }
  const abrir = (e) => { setDet(catalogo.find((x) => x.id === e.id)); window.scrollTo({ top: 0 }) }

  if (det) return <section className="flex-1 bg-white"><EventoDetalhe e={det} fav={favs.includes(det.id)} onFav={favoritar} onVoltar={() => setDet(null)} onMapa={onMapa} onShare={compartilhar} onAbrir={abrir} selecoes={selecoes} setSelecoes={setSelecoes} /></section>

  const personalizado = cat === 'para-voce' && !fil.length
  const pf = perfis.find((p) => p.id === perfil)
  const nInt = Object.values(selecoes).flat().length
  return (
    <section className="flex-1 flex flex-col fundo-sol pb-6">
      <div className="px-5 pt-5">
        <h1 className="text-[1.6rem] leading-tight font-extrabold">Descubra. Explore. Viva.</h1>
        <p className="text-sm text-tinta/70">Eventos e lugares de Porto Alegre</p>
      </div>

      <div className="flex gap-3 overflow-x-auto px-5 pt-4 pb-2" role="tablist" aria-label="Categorias">
        {CATEGORIAS.map((x) => (
          <button key={x.id} role="tab" aria-selected={cat === x.id} onClick={() => { setCat(x.id); setSub(null) }} className="shrink-0 w-[4.5rem] flex flex-col items-center gap-1 active:scale-90 transition">
            <span className={`w-16 h-16 rounded-full p-[3px] bg-gradient-to-tr from-laranja via-sol to-[#6CCBEA] transition ${cat === x.id ? 'scale-110 shadow-lg' : 'opacity-70'}`}>
              <span className="w-full h-full rounded-full bg-white grid place-items-center text-2xl border-2 border-white">{x.ic}</span>
            </span>
            <span className={`text-[0.7rem] leading-tight text-center font-bold ${cat === x.id ? 'text-laranja' : 'text-tinta/70'}`}>{x.nome}</span>
          </button>
        ))}
      </div>

      {c.subs?.length > 0 && (
        <div className="flex gap-2 overflow-x-auto px-5 py-2">
          {[null, ...c.subs].map((s) => <button key={s || 'todas'} aria-pressed={sub === s} onClick={() => setSub(s)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold border transition active:scale-95 ${sub === s ? 'bg-tinta text-white border-tinta' : 'bg-white border-black/10'}`}>{s || 'Todas'}</button>)}
        </div>
      )}
      <div className="flex gap-2 overflow-x-auto px-5 py-2" role="group" aria-label="Filtros">
        {FILTROS.map((f) => <button key={f.id} aria-pressed={fil.includes(f.id)} onClick={() => alternar(f.id)} className={`shrink-0 rounded-full px-3 py-2 text-xs font-bold border transition active:scale-95 ${fil.includes(f.id) ? 'bg-gradient-to-r from-laranja to-[#F28A3D] text-white border-laranja shadow' : f.id === 'avaliados' ? 'bg-white border-black/10 text-tinta/50' : 'bg-white border-black/10'}`}>{f.ic} {f.nome}</button>)}
      </div>
      {aviso && <p role="status" className="mx-5 mt-1 rounded-xl bg-laranja-100 text-laranja-700 px-4 py-2 text-sm font-semibold">{aviso}</p>}

      <div key={cat + (sub || '') + fil.join()} className="px-5 animate-enter">
        {personalizado ? (
          <>
            <p className="text-sm text-tinta/70 mt-3">{nInt || pf ? `Escolhas para você${pf ? ` (${pf.titulo})` : ''}${nInt ? `, com base em ${nInt} lugar${nInt > 1 ? 'es' : ''} que você marcou.` : '.'}` : 'Marque seus interesses no Início para personalizar esta página.'}</p>
            <Secao titulo="Descubra hoje" itens={geral.filter((e) => e.dias?.includes(hoje)).slice(0, 6)} onAbrir={abrir} />
            <Secao titulo="Perto de você" itens={pos ? [...geral].filter((e) => e._km <= 5).sort((a, b) => a._km - b._km).slice(0, 6) : []} onAbrir={abrir}
              vazio={<div className="rounded-2xl bg-white border border-black/10 shadow-md p-4"><p className="text-sm text-tinta/80">{pos ? 'Nada a menos de 5 km de você por enquanto.' : 'Usamos sua localização só para mostrar o que está por perto. Você decide.'}</p>{!pos && <Botao className="mt-3" onClick={() => pedirLocal()}>📍 Mostrar o que está perto</Botao>}</div>} />
            <Secao titulo="Destaques de Porto Alegre" itens={geral.filter((e) => e.destaque).slice(0, 6)} onAbrir={abrir} />
            <Secao titulo="Experiências gratuitas" itens={geral.filter((e) => e.gratuito === true).slice(0, 6)} onAbrir={abrir} />
            <Secao titulo="Neste fim de semana" itens={geral.filter((e) => e.dias?.includes(6) || e.dias?.includes(0)).slice(0, 6)} onAbrir={abrir} />
            <Secao titulo="Para famílias" itens={geral.filter((e) => e.familia).slice(0, 6)} onAbrir={abrir} />
            <Secao titulo="Experiências culturais" itens={geral.filter((e) => e.categorias.includes('cultura')).slice(0, 6)} onAbrir={abrir} />
          </>
        ) : (
          <>
            <p className="text-sm text-tinta/70 mt-3" aria-live="polite">{lista.length} resultado{lista.length === 1 ? '' : 's'}{fil.length ? ` · ${fil.length} filtro${fil.length > 1 ? 's' : ''}` : ''}</p>
            <div className="mt-3 space-y-4">
              {lista.map((e) => <div key={e.id} className="relative"><EventoCard e={e} fav={favs.includes(e.id)} onFav={favoritar} onAbrir={abrir} onMapa={onMapa} onShare={compartilhar} /></div>)}
            </div>
            {!lista.length && (
              <div className="mt-4 rounded-3xl bg-white border border-black/10 shadow-md p-6 text-center">
                <p className="text-4xl" aria-hidden>{c.ic}</p>
                <p className="font-bold text-lg mt-2">Nada por aqui ainda</p>
                <p className="text-sm text-tinta/70 mt-1">{fil.length ? 'Nenhum resultado combina com todos os filtros. Tente tirar algum.' : cat === 'cinema' ? 'A programação de cinemas depende de conexão com as redes (Cinemark, GNC). Em breve.' : cat === 'servicos' ? 'Serviços de parceiros chegam com o cadastro de empresas.' : 'Em breve teremos mais opções nesta categoria.'}</p>
                {(fil.length > 0 || sub) && <Botao variante="suave" className="mt-4" onClick={() => { setFil([]); setSub(null) }}>Limpar filtros</Botao>}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
