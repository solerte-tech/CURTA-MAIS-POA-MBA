import { useState, useCallback, useEffect, useMemo } from 'react'
import Splash from './components/Splash'
import SelecaoPerfil from './components/SelecaoPerfil'
import SelecaoPreferencias from './components/SelecaoPreferencias'
import Cuidado from './components/Cuidado'
import Roteiro from './components/Roteiro'
import MapaWaze from './components/MapaWaze'
import Eventos from './components/Eventos'
import BarraNavegacao from './components/BarraNavegacao'
import BarraAcessibilidade from './components/BarraAcessibilidade'
import InstalarApp from './components/InstalarApp'
import { perfis, temas } from './data'
import { eventos, ordenar } from './eventos'
import { organizar } from './organizador'
import { interpretar } from './comandos'
import { falar, parar, ouvir, suportaVoz } from './voz'

const ESCALAS = [1, 1.15, 1.3, 1.5]

export default function App() {
  const [splash, setSplash] = useState(true)
  const [aba, setAba] = useState('inicio')
  const [passo, setPasso] = useState('perfil')
  const [perfil, setPerfil] = useState(null)
  const [selecoes, setSelecoes] = useState({})
  const [aberto, setAberto] = useState(null)
  const [ajuda, setAjuda] = useState(null)
  const [esc, setEsc] = useState(0)
  const [ouvindo, setOuvindo] = useState(false)
  const [aviso, setAviso] = useState('')
  const [viagem, setViagem] = useState({ chegada: '', saida: '', pessoas: 2, orcamento: '', transporte: '', principal: null, proximo: '' })
  const [plano, setPlano] = useState([])
  const [modo, setModo] = useState('virtual')
  const [mobilidade, setMobilidade] = useState('car')
  const [satelite, setSatelite] = useState(false)
  const [foco, setFoco] = useState(null)
  const fimSplash = useCallback(() => setSplash(false), [])
  const total = Object.values(selecoes).flat().length
  const tela = aba === 'inicio' ? passo : aba

  const doPlano = useMemo(() => plano.flatMap((d) => [d.manha, d.tarde, d.noite]).filter(Boolean), [plano])
  const escolhidos = useMemo(() => eventos.filter((e) => (selecoes[e.tema] || []).includes(e.titulo)), [selecoes])
  const paradas = useMemo(() => (doPlano.length ? doPlano : ordenar(escolhidos.length ? escolhidos : eventos)), [doPlano, escolhidos])
  const padrao = !doPlano.length && !escolhidos.length

  const falas = {
    perfil: 'Qual é a companhia de hoje? Toque ou diga: só eu, a dois, em família, com a galera, com pet, ou na correria. Depois diga avançar.',
    preferencias: 'O que vamos curtir? Toque ou diga um tema: orla, gastronomia, parques, cultura, noite ou compras. Depois diga avançar.',
    cuidado: 'Cuidar de você é o nosso passeio. Você precisa de ajuda para navegar? Diga sim ou não, e depois continuar.',
    roteiro: 'Seu roteiro tem três passos: viagem e clima, meu roteiro e pronto. Diga organizar roteiro para eu montar o passeio.',
    mapa: 'Este é o mapa. Escolha turismo virtual ou tempo real, e diga a pé, carro, uber, patinete ou bike.',
    eventos: 'Descubra eventos e lugares de Porto Alegre. Escolha uma categoria, use os filtros e toque em detalhes.',
  }

  useEffect(() => { document.documentElement.style.fontSize = ESCALAS[esc] * 100 + '%' }, [esc])
  useEffect(() => { if (ajuda && !splash) falar(falas[tela]) }, [tela]) // eslint-disable-line
  useEffect(() => { if (!aviso) return; const t = setTimeout(() => setAviso(''), 6000); return () => clearTimeout(t) }, [aviso])

  const avisar = (m, voz) => { setAviso(m); if (voz) falar(m) }
  const zoom = (d) => setEsc((e) => Math.min(3, Math.max(0, e + d)))
  const ler = () => falar(falas[tela])
  const irAba = (id) => { setFoco(null); setAba(id) }
  const verNoMapa = (e) => { setFoco(e); setAba('mapa') }
  const organizarPlano = () => setPlano(organizar(perfil, selecoes, viagem))
  const avancar = (voz) => {
    if (aba !== 'inicio') return
    if (passo === 'perfil') perfil ? setPasso('preferencias') : avisar('Escolha primeiro a companhia de hoje.', voz)
    else if (passo === 'preferencias') total ? setPasso('cuidado') : avisar('Escolha pelo menos um lugar.', voz)
    else ajuda === null ? avisar('Responda se precisa de ajuda.', voz) : setAba('roteiro')
  }
  const voltar = () => {
    if (aba !== 'inicio') setAba('inicio')
    else if (passo === 'cuidado') setPasso('preferencias')
    else if (passo === 'preferencias') setPasso('perfil')
  }
  const escolherAjuda = (v) => {
    setAjuda(v)
    if (v) { setEsc((e) => Math.max(e, 2)); falar('Certo! Vou ler as telas em voz alta e aumentei as letras. Você também pode falar comigo pelo microfone.') }
  }
  const aplicar = (a, voz) => {
    switch (a.acao) {
      case 'ir': setAba(a.aba); break
      case 'explorar': setAba('mapa'); break
      case 'satelite': setAba('mapa'); setSatelite((v) => !v); break
      case 'modo': setAba('mapa'); setModo(a.valor); break
      case 'mobilidade': setAba('mapa'); setMobilidade(a.id); break
      case 'organizar': setAba('roteiro'); organizarPlano(); avisar('Organizei seu roteiro!', voz); break
      case 'zoom': zoom(a.delta); break
      case 'ler': ler(); break
      case 'voltar': voltar(); break
      case 'avancar': avancar(voz); break
      case 'ajuda': setAba('inicio'); setPasso('cuidado'); escolherAjuda(a.valor); break
      case 'perfil': setAba('inicio'); setPasso('perfil'); setPerfil(a.id); avisar(`Escolhi ${perfis.find((p) => p.id === a.id).titulo}. Diga avançar.`, voz); break
      case 'tema': setAba('inicio'); setPasso('preferencias'); setAberto(a.id); avisar(`Abri ${temas.find((t) => t.id === a.id).titulo}. Diga marcar todos ou toque nos lugares.`, voz); break
      case 'marcarTodos': if (aberto) { setSelecoes((s) => ({ ...s, [aberto]: temas.find((t) => t.id === aberto).opcoes })); avisar('Marquei todos. Diga avançar.', voz) } break
    }
  }
  const mic = () => {
    if (ouvindo) return
    if (!suportaVoz) return avisar('Este navegador não reconhece voz. Use o Chrome ou o Safari.', true)
    parar(); setOuvindo(true); setAviso('Ouvindo… fale agora')
    ouvir(
      (t) => { setAviso(''); const a = interpretar(t); a ? aplicar(a, true) : avisar(`Não entendi "${t}". Tente: avançar, roteiro ou aumentar letra.`, true) },
      () => setOuvindo(false),
      (e) => { setOuvindo(false); avisar(e === 'not-allowed' ? 'Permita o microfone no navegador.' : 'Não consegui ouvir. Toque no microfone e tente de novo.') },
    )
  }

  const caixa = 'max-w-md mx-auto min-h-screen flex flex-col bg-white md:my-6 md:min-h-[calc(100vh-3rem)] md:rounded-[2.5rem] md:shadow-2xl'
  if (splash) return <main className={caixa}><Splash onDone={fimSplash} /></main>
  return (
    <main className={caixa}>
      <BarraAcessibilidade ouvindo={ouvindo} onMic={mic} onZoom={zoom} onLer={ler} />
      {aviso && <p role="status" aria-live="polite" className="mx-4 mt-2 rounded-xl bg-laranja-100 text-laranja-700 px-4 py-2 text-sm font-semibold">{aviso}</p>}
      <div key={tela} className="animate-enter flex-1 flex flex-col">
        {tela === 'perfil' && <SelecaoPerfil valor={perfil} onChange={setPerfil} onNext={() => avancar(false)} />}
        {tela === 'preferencias' && <SelecaoPreferencias selecoes={selecoes} setSelecoes={setSelecoes} aberto={aberto} setAberto={setAberto} onBack={voltar} onNext={() => avancar(false)} />}
        {tela === 'cuidado' && <Cuidado ajuda={ajuda} onAjuda={escolherAjuda} onNext={() => avancar(false)} onBack={voltar} />}
        {tela === 'roteiro' && <Roteiro perfilId={perfil} selecoes={selecoes} setSelecoes={setSelecoes} plano={plano} onOrganizar={organizarPlano} viagem={viagem} setViagem={setViagem} onMapa={() => setAba('mapa')} onEventos={() => setAba('eventos')} onInicio={() => { setAba('inicio'); setPasso('perfil') }} />}
        {tela === 'mapa' && <MapaWaze foco={foco} paradas={paradas} padrao={padrao} modo={modo} setModo={setModo} mobilidade={mobilidade} setMobilidade={setMobilidade} satelite={satelite} setSatelite={setSatelite} selecoes={selecoes} setSelecoes={setSelecoes} onRoteiro={() => setAba('roteiro')} />}
        {tela === 'eventos' && <Eventos selecoes={selecoes} setSelecoes={setSelecoes} perfil={perfil} onMapa={verNoMapa} />}
      </div>
      <BarraNavegacao aba={aba} onChange={irAba} />
      <InstalarApp />
    </main>
  )
}
