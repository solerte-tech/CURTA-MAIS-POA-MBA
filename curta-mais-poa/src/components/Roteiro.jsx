import { useState } from 'react'
import { perfis, temas } from '../data'
import Botao from './Botao'
import Onda from './Onda'
import Clima from './Clima'
import DadosViagem from './DadosViagem'

const SLOT = { manha: ['☀️', 'Manhã'], tarde: ['🌇', 'Tarde'], noite: ['🌙', 'Noite'] }
const PASSOS = [['1', '☀️', 'Viagem e clima'], ['2', '📋', 'Meu roteiro'], ['3', '🧭', 'Pronto!']]
const fmt = (d) => d.split('-').reverse().slice(0, 2).join('/')
const dataDoDia = (ini, n) => { const x = new Date(ini + 'T12:00:00'); x.setDate(x.getDate() + n - 1); return x.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' }).replace('.', '') }

function Passos({ passo, onPasso, pronto }) {
  return (
    <ol className="flex items-start" aria-label="Etapas do roteiro">
      {PASSOS.map(([n, ic, nome], i) => {
        const feito = i < passo, atual = i === passo, bloqueado = i > 0 && !pronto && i > passo
        return (
          <li key={n} className="flex-1 flex flex-col items-center relative">
            {i > 0 && <span className={`absolute top-5 right-1/2 w-full h-1 -z-0 rounded-full ${i <= passo ? 'bg-gradient-to-r from-laranja to-[#6CCBEA]' : 'bg-areia-200'}`} />}
            <button onClick={() => onPasso(i)} disabled={bloqueado} aria-current={atual ? 'step' : undefined}
              className={`relative z-10 w-11 h-11 rounded-full grid place-items-center text-lg font-extrabold border-4 border-white shadow-md transition duration-150 active:scale-90 disabled:opacity-50 ${atual ? 'bg-gradient-to-br from-laranja to-[#F28A3D] text-white scale-110' : feito ? 'bg-agua text-white' : 'bg-areia-200 text-tinta/70'}`}>
              {feito ? '✓' : ic}
            </button>
            <span className={`mt-1 text-xs font-bold text-center ${atual ? 'text-laranja' : 'text-tinta/60'}`}>{nome}</span>
          </li>
        )
      })}
    </ol>
  )
}

export default function Roteiro({ perfilId, selecoes, setSelecoes, plano, onOrganizar, viagem: v, setViagem, onMapa, onEventos, onInicio }) {
  const [passo, setPasso] = useState(0)
  const [gerando, setGerando] = useState(false)
  const perfil = perfis.find((p) => p.id === perfilId)
  const lista = temas.filter((t) => selecoes[t.id])
  const tem = plano.length > 0 || lista.length > 0
  const nParadas = plano.reduce((n, d) => n + ['manha', 'tarde', 'noite'].filter((s) => d[s]).length, 0) || Object.values(selecoes).flat().length
  const ir = (i) => { setPasso(i); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const organizar = () => { setGerando(true); setTimeout(() => { onOrganizar(); setGerando(false) }, 900) }
  const remover = (t, o) => setSelecoes((s) => { const n = s[t].filter((x) => x !== o); const { [t]: _, ...r } = s; return n.length ? { ...r, [t]: n } : r })
  const chips = [v.chegada && v.saida && `📅 ${fmt(v.chegada)} a ${fmt(v.saida)}`, `👥 ${v.pessoas} pessoa${v.pessoas > 1 ? 's' : ''}`, v.transporte && `🧳 ${v.transporte}`, v.orcamento && `💰 ${v.orcamento}`, v.principal === true && '📍 Destino: Porto Alegre', v.principal === false && `➡️ ${v.proximo ? `Próximo: ${v.proximo}` : 'De passagem'}`].filter(Boolean)
  const Nav = ({ proximo, rotulo = 'Continuar ›', desligado }) => (
    <div className="mt-8 space-y-1">
      <Botao disabled={desligado} onClick={proximo}>{rotulo}</Botao>
      {passo > 0 && <Botao variante="link" onClick={() => ir(passo - 1)}>‹ Voltar</Botao>}
    </div>
  )
  const Dia = ({ dia, compacto }) => (
    <div className="rounded-3xl bg-white border border-black/10 shadow-md overflow-hidden">
      <p className="bg-gradient-to-r from-laranja to-[#F28A3D] text-white font-bold px-4 py-2">Dia {dia.n}{v.chegada ? ` · ${dataDoDia(v.chegada, dia.n)}` : ''}</p>
      <div className={compacto ? 'p-3 space-y-2' : 'p-4 space-y-4'}>
        {['manha', 'tarde', 'noite'].filter((s) => dia[s]).map((s) => {
          const e = dia[s], t = temas.find((x) => x.id === e.tema)
          return (
            <div key={s} className="flex items-center gap-3">
              <span className={`${compacto ? 'w-9 h-9 text-base' : 'w-11 h-11 text-xl'} shrink-0 rounded-full bg-laranja-100 grid place-items-center`} aria-hidden>{SLOT[s][0]}</span>
              <div className="flex-1 min-w-0"><p className="text-xs font-bold uppercase text-laranja">{SLOT[s][1]}</p><p className="font-bold leading-tight">{e.titulo}</p>{!compacto && <p className="text-sm text-tinta/70">{e.local}</p>}</div>
              {!compacto && t && <img src={t.img} alt="" className="h-10 w-12 object-contain" />}
            </div>
          )
        })}
      </div>
    </div>
  )

  return (
    <section className="px-5 pt-5 pb-8 flex flex-col flex-1 fundo-sol">
      <Passos passo={passo} onPasso={ir} pronto={tem} />

      {passo === 0 && (
        <div key="p0" className="animate-enter">
          <h1 className="text-[1.7rem] leading-tight font-medium text-center mt-6">Do café ao pôr do sol, é Porto Alegre.</h1>
          <Onda />
          <p className="text-center mt-3 text-lg text-tinta/90">Conte como será sua viagem e veja o clima da semana.</p>
          <Clima />
          <DadosViagem viagem={v} setViagem={setViagem} />
          <Nav proximo={() => ir(1)} />
        </div>
      )}

      {passo === 1 && (
        <div key="p1" className="animate-enter">
          <div className="flex items-center justify-between mt-6">
            <h1 className="text-[1.7rem] font-medium">Meu roteiro</h1>
            {perfil && <span className="flex items-center gap-2 rounded-full bg-white border border-black/10 shadow px-3 py-1 text-sm font-bold"><img src={perfil.img} alt="" className="h-8 w-9 object-contain" />{perfil.titulo}</span>}
          </div>
          <p className="text-tinta/70 mt-1">Veja seus lugares ou peça para o app organizar o passeio.</p>
          {gerando ? (
            <div className="mt-8 rounded-3xl bg-white border border-black/10 shadow-md p-8 text-center">
              <p className="text-5xl animate-bounce" aria-hidden>🧭</p>
              <p className="font-bold text-lg mt-3">Organizando seu roteiro…</p>
              <p className="text-tinta/70 text-sm">Pensando no perfil {perfil ? `“${perfil.titulo}”` : 'do passeio'}</p>
            </div>
          ) : plano.length ? (
            <>
              <div className="mt-5 space-y-4">{plano.map((d) => <Dia key={d.n} dia={d} />)}</div>
              <Botao variante="link" className="mt-3" onClick={organizar}>↻ Organizar de novo</Botao>
              <Nav proximo={() => ir(2)} />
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
              <Nav proximo={() => ir(2)} rotulo="Continuar sem organizar ›" />
            </>
          ) : (
            <div className="mt-6 rounded-3xl bg-white border border-black/10 shadow-md p-6 text-center">
              <p className="text-5xl" aria-hidden>🧭</p>
              <p className="font-bold text-lg mt-3">Seu roteiro está vazio</p>
              <p className="text-tinta/70 mt-1">Deixe o app montar um passeio para você.</p>
              <Botao className="mt-5" onClick={organizar}>✨ Organizar para mim</Botao>
              <Botao variante="link" className="mt-1" onClick={onInicio}>Escolher meus lugares</Botao>
              {!perfil && <p className="text-xs text-tinta/60 mt-3">Dica: escolha sua companhia em Início para personalizar.</p>}
              <Botao variante="link" className="mt-1" onClick={() => ir(0)}>‹ Voltar</Botao>
            </div>
          )}
        </div>
      )}

      {passo === 2 && (
        <div key="p2" className="animate-enter">
          <div className="text-center mt-6"><p className="text-5xl" aria-hidden>🎉</p><h1 className="text-[1.7rem] font-medium mt-1">Tudo pronto!</h1><p className="text-tinta/70">Confira o resumo e comece o passeio.</p></div>
          <div className="grid grid-cols-3 gap-2 mt-5 text-center">
            {[[plano.length || 1, plano.length === 1 || !plano.length ? 'dia' : 'dias'], [nParadas, nParadas === 1 ? 'parada' : 'paradas'], [v.pessoas, v.pessoas === 1 ? 'pessoa' : 'pessoas']].map(([n, t]) => (
              <div key={t} className="rounded-2xl bg-white border border-black/10 shadow-md py-3"><p className="text-3xl font-extrabold text-laranja">{n}</p><p className="text-xs font-bold text-tinta/70">{t}</p></div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mt-4">{chips.map((c) => <span key={c} className="rounded-full bg-laranja-100 text-laranja-700 px-3 py-1 text-xs font-bold">{c}</span>)}</div>
          <div className="mt-4 space-y-3">
            {plano.length ? plano.map((d) => <Dia key={d.n} dia={d} compacto />) : lista.map((t) => <div key={t.id} className="rounded-2xl bg-white border border-black/10 shadow-md p-3"><p className="font-bold">{t.titulo}</p><p className="text-sm text-tinta/70">{selecoes[t.id].join(' · ')}</p></div>)}
          </div>
          <button onClick={onMapa} className="neon mt-7 w-full rounded-2xl py-5 text-xl font-extrabold text-white transition duration-150 active:scale-95">🧭 Iniciar passeio no mapa</button>
          <Botao variante="suave" className="mt-3" onClick={onEventos}>📅 Ver mais eventos</Botao>
          <Botao variante="link" className="mt-1" onClick={() => ir(1)}>‹ Voltar</Botao>
        </div>
      )}
    </section>
  )
}
