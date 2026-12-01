import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Botao from './Botao'

// Convite para instalar o app na tela inicial (Android: botão nativo; iPhone: passo a passo).
export default function InstalarApp() {
  const [evt, setEvt] = useState(window.__instalar)
  const [fechado, setFechado] = useState(false)
  const [guia, setGuia] = useState(false)
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const instalado = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone
  useEffect(() => {
    const h = () => setEvt(window.__instalar)
    window.addEventListener('instalar-pronto', h)
    window.addEventListener('appinstalled', () => setFechado(true))
    return () => window.removeEventListener('instalar-pronto', h)
  }, [])
  if (fechado || instalado || location.protocol === 'file:' || (!evt && !ios)) return null
  const instalar = async () => { if (evt) { evt.prompt(); try { await evt.userChoice } catch (e) { /* ignora */ } window.__instalar = null; setEvt(null); setFechado(true) } else setGuia(true) }
  return createPortal(
    <div className="fixed inset-x-3 bottom-24 z-40 mx-auto max-w-md rounded-3xl bg-white shadow-2xl border border-black/10 p-4 animate-enter" role="dialog" aria-label="Instalar o app">
      {guia ? (
        <>
          <p className="font-extrabold text-lg">Instalar no iPhone / iPad</p>
          <ol className="mt-2 text-sm space-y-1 list-decimal pl-5 text-tinta/90">
            <li>Abra este link no <b>Safari</b>.</li>
            <li>Toque em <b>Compartilhar</b> (o quadrado com a seta ↑).</li>
            <li>Escolha <b>Adicionar à Tela de Início</b>.</li>
            <li>Toque em <b>Adicionar</b>. Pronto!</li>
          </ol>
          <Botao variante="link" className="mt-1" onClick={() => setFechado(true)}>Entendi</Botao>
        </>
      ) : (
        <div className="flex items-center gap-3">
          <img src="./icon-192.png" alt="" className="w-14 h-14 rounded-2xl border border-black/10" />
          <div className="flex-1 min-w-0">
            <p className="font-extrabold leading-tight">Instale o Curta Mais Poa</p>
            <p className="text-sm text-tinta/70">Use como app no {ios ? 'iPhone' : 'celular'}, sem loja.</p>
          </div>
        </div>
      )}
      {!guia && (
        <div className="grid grid-cols-[1fr_auto] gap-2 mt-3">
          <Botao onClick={instalar}>{evt ? '⬇️ Instalar app' : '⬇️ Como instalar'}</Botao>
          <button onClick={() => setFechado(true)} className="px-4 rounded-2xl bg-areia-200 font-bold text-sm active:scale-95 transition">Agora não</button>
        </div>
      )}
    </div>,
    document.body,
  )
}
