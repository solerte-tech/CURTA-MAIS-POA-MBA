import { useState } from 'react'
import { perfis, temas } from '../data'
import Botao from './Botao'
import Onda from './Onda'
import Clima from './Clima'
import DadosViagem from './DadosViagem'

const SLOT = { manha: ['☀️', 'Manhã'], tarde: ['🌇', 'Tarde'], noite: ['🌙', 'Noite'] }
const fmt = (d) => d.split('-').reverse().slice(0, 2).join('/')
const dataDoDia = (ini, n) => { const x = new Date(ini + 'T12:00:00'); x.setDate(x.getDate() + n - 1); return x.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' }).replace('.', '') }

export default function Roteiro({ perfilId, selecoes, setSelecoes, plano, onOrganizar, viagem: v, setViagem, onMapa, onInicio }) {
  const [vista, setVista] = useState('roteiro')
  const [gerando, setGerando] = useState(false)
  const perfil = perfis.find((p) => p.id === perfilId)
  const lista = temas.filter((t) => selecoes[t.id])
  const organizar = () => { setGerando(true); setTimeout(() => { onOrganizar(); setGerando(false) }, 900) }
  const remover = (t, o) => setSelecoes((s) => { const n = s[t].filter((x) => x !== o); const { [t]: _, ...r } = s; return n.length ? { ...r, [t]: n } : r })
  const chips = [v.chegada && v.saida && `📅 ${fmt(v.chegada)} a ${fmt(v.saida)}`, `👥 ${v.pessoas}`, v.transporte && `🧳 ${v.transporte}`, v.orcamento && `💰 ${v.orcamento}`, v.principal === false && `➡️ ${v.proximo || 'De passagem'}`].filter(Boolean)

  return (
    <section className="px-5 pt-5 pb-8 flex flex-col flex-1 fundo-sol">
      <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-areia-200" role="tablist">
        {[['roteiro', '📋 Meu roteiro'], ['viagem', '☀️ Viagem e clima']].map(([id, t]) => (
          <button key={id} role="tab" aria-selected={vista === id} onClick={() => setVista(id)}
            className={`rounded-xl py-3 font-bold text-sm transition duration-150 active:scale-95 ${vista === id ? 'bg-white text-laranja shadow-md' : 'text-tinta/70'}`}>{t}</button>
        ))}
      </div>

      {vista === 'viagem' ? (
        <div key="v" className="animate-enter">
          <h1 className="text-[1.7rem] leading-tight font-medium text-center mt-6">Do café ao pôr do sol, é Porto Alegre.</h1>
          <Onda />
          <p className="text-center mt-3 text-lg text-tinta/90">Seu guia de lazer, cultura e sabores. Mapa vivo, eventos e roteiros para curtir a cidade agora.</p>
          <Clima />
          <DadosViagem viagem={v} setViagem={setViagem} />
          <button onClick={onMapa} className="neon mt-8 w-full rounded-2xl py-5 text-xl font-extrabold text-white transition duration-150 active:scale-95">Explorar o mapa</button>
        </div>
      ) : (
        <div key="r" className="animate-enter">
          <div className="flex items-center justify-between mt-5">
            <h1 className="text-[1.7rem] font-medium">Seu roteiro</h1>
            {perfil && <span className="flex items-center gap-2 rounded-full bg-white border border-black/10 shadow px-3 py-1 text-sm font-bold"><img src={perfil.img} alt="" className="h-7 w-8 object-contain" />{perfil.titulo}</span>}
          </div>
          <div className="flex flex-wrap gap-2 mt-3">{chips.map((c) => <span key={c} className="rounded-full bg-laranja-100 text-laranja-700 px-3 py-1 text-xs font-bold">{c}</span>)}</div>

          {gerando ? (
            <div className="mt-8 rounded-3xl bg-white border border-black/10 shadow-md p-8 text-center">
              <p className="text-5xl animate-bounce" aria-hidden>🧭</p>
              <p className="font-bold text-lg mt-3">Organizando seu roteiro…</p>
              <p className="text-tinta/70 text-sm">Pensando no perfil {perfil ? `“${perfil.titulo}”` : 'do passeio'}</p>
            </div>
          ) : plano.length ? (
            <>
              <div className="mt-5 space-y-4">
                {plano.map((dia) => (
                  <div key={dia.n} className="rounded-3xl bg-white border border-black/10 shadow-md overflow-hidden">
                    <p className="bg-gradient-to-r from-laranja to-[#F28A3D] text-white font-bold px-4 py-2">Dia {dia.n}{v.chegada ? ` · ${dataDoDia(v.chegada, dia.n)}` : ''}</p>
                    <div className="p-4 space-y-4">
                      {['manha', 'tarde', 'noite'].filter((s) => s in dia).map((s) => {
                        const e = dia[s]; if (!e) return null
                        const t = temas.find((x) => x.id === e.tema)
                        return (
                          <div key={s} className="flex items-center gap-3">
                            <span className="w-11 h-11 shrink-0 rounded-full bg-laranja-100 grid place-items-center text-xl" aria-hidden>{SLOT[s][0]}</span>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold uppercase text-laranja">{SLOT[s][1]}</p>
                              <p className="font-bold leading-tight">{e.titulo}</p>
                              <p className="text-sm text-tinta/70">{e.local}</p>
                            </div>
                            <img src={t.img} alt="" className="h-10 w-12 object-contain" />
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={onMapa} className="neon mt-6 w-full rounded-2xl py-4 text-lg font-extrabold text-white transition active:scale-95">🧭 Iniciar passeio no mapa</button>
              <Botao variante="link" className="mt-2" onClick={organizar}>Organizar de novo</Botao>
            </>
          ) : lista.length ? (
            <>
              <p className="mt-5 font-bold">Seus lugares</p>
              <div className="mt-2 space-y-3">
                {lista.map((t) => (
                  <div key={t.id} className="rounded-3xl bg-white border border-black/10 shadow-md p-4">
                    <p className="font-bold flex items-center gap-3"><img src={t.img} alt="" className="h-10 w-12 object-contain" />{t.titulo}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {selecoes[t.id].map((o) => <span key={o} className="inline-flex items-center gap-2 rounded-full bg-laranja-100 text-laranja-700 pl-3 pr-1 py-1 text-sm font-semibold">{o}<button aria-label={`Remover ${o}`} onClick={() => remover(t.id, o)} className="w-6 h-6 rounded-full bg-white/80 font-bold active:scale-90 transition">✕</button></span>)}
                    </div>
                  </div>
                ))}
              </div>
              <Botao className="mt-6" onClick={organizar}>✨ Organizar meu roteiro</Botao>
              <Botao variante="link" className="mt-1" onClick={onMapa}>Ir direto para o mapa</Botao>
            </>
          ) : (
            <div className="mt-6 rounded-3xl bg-white border border-black/10 shadow-md p-6 text-center">
              <p className="text-5xl" aria-hidden>🧭</p>
              <p className="font-bold text-lg mt-3">Seu roteiro está vazio</p>
              <p className="text-tinta/70 mt-1">Deixe o app montar um passeio para você.</p>
              <Botao className="mt-5" onClick={organizar}>✨ Organizar para mim</Botao>
              <Botao variante="link" className="mt-1" onClick={onInicio}>Escolher meus lugares</Botao>
              {!perfil && <p className="text-xs text-tinta/60 mt-3">Dica: escolha sua companhia em Início para personalizar.</p>}
            </div>
          )}
        </div>
      )}
    </section>
  )
}
