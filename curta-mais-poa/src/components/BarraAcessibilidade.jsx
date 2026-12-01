import logo from '../assets/logo.jpg'

export function Bt({ rotulo, ativo, className = '', ...p }) {
  return <button aria-label={rotulo} title={rotulo} {...p}
    className={`w-11 h-11 shrink-0 rounded-full font-bold text-lg grid place-items-center transition duration-150 active:scale-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-laranja ${ativo ? 'bg-laranja text-white animate-pulse' : 'bg-areia-200 text-tinta'} ${className}`} />
}

export default function BarraAcessibilidade({ ouvindo, onMic, onZoom, onLer }) {
  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur flex items-center justify-between gap-2 px-4 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 border-b border-black/5">
      <img src={logo} alt="Curta Mais Poa" className="h-10" />
      <div className="flex gap-2">
        <Bt rotulo="Falar um comando de voz" ativo={ouvindo} onClick={onMic}>🎤</Bt>
        <Bt rotulo="Diminuir letras" onClick={() => onZoom(-1)}>A−</Bt>
        <Bt rotulo="Aumentar letras" onClick={() => onZoom(1)}>A+</Bt>
        <Bt rotulo="Ler a tela em voz alta" onClick={onLer}>🔊</Bt>
      </div>
    </header>
  )
}
