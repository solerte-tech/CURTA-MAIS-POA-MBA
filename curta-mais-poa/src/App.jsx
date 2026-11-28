import { useState, useCallback } from 'react'
import Splash from './components/Splash'
import SelecaoPerfil from './components/SelecaoPerfil'
import SelecaoPreferencias from './components/SelecaoPreferencias'
import Resumo from './components/Resumo'

export default function App() {
  const [etapa, setEtapa] = useState('splash')
  const [perfil, setPerfil] = useState(null)
  const [selecoes, setSelecoes] = useState({})
  const fimSplash = useCallback(() => setEtapa('perfil'), [])
  const reiniciar = () => { setPerfil(null); setSelecoes({}); setEtapa('perfil') }

  return (
    <main className="max-w-md mx-auto min-h-screen bg-white md:my-6 md:min-h-[calc(100vh-3rem)] md:rounded-[2.5rem] md:shadow-2xl md:overflow-hidden">
      <div key={etapa} className="animate-enter">
        {etapa === 'splash' && <Splash onDone={fimSplash} />}
        {etapa === 'perfil' && <SelecaoPerfil valor={perfil} onChange={setPerfil} onNext={() => setEtapa('preferencias')} />}
        {etapa === 'preferencias' && <SelecaoPreferencias selecoes={selecoes} setSelecoes={setSelecoes} onBack={() => setEtapa('perfil')} onNext={() => setEtapa('resumo')} />}
        {etapa === 'resumo' && <Resumo perfilId={perfil} selecoes={selecoes} onBack={() => setEtapa('preferencias')} onReset={reiniciar} />}
      </div>
    </main>
  )
}
