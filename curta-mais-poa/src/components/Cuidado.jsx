import Botao from './Botao'
import Progresso from './Progresso'
import CasalIdosos from './CasalIdosos'

export default function Cuidado({ ajuda, onAjuda, onNext, onBack }) {
  return (
    <section className="px-6 pt-6 pb-6 flex flex-col flex-1 fundo-sol">
      <Progresso atual={2} />
      <CasalIdosos className="w-full max-w-[17rem] mx-auto" />
      <h1 className="text-[1.7rem] leading-tight font-medium text-center mt-3">Cuidar de você é o nosso passeio</h1>
      <p className="text-center mt-2 text-lg text-tinta/80">Sem pressa, no seu ritmo.</p>
      <h2 className="text-xl font-bold text-center mt-8">Precisa de ajuda para navegar?</h2>
      <div className="grid grid-cols-2 gap-3 mt-3">
        {[[true, '🤝 Sim, quero'], [false, '👍 Não, obrigado(a)']].map(([v, t]) => (
          <button key={t} aria-pressed={ajuda === v} onClick={() => onAjuda(v)}
            className={`rounded-2xl py-5 px-2 text-lg font-bold border-2 transition duration-150 active:scale-95 ${ajuda === v ? 'bg-gradient-to-r from-laranja to-[#F28A3D] text-white border-laranja shadow-lg' : 'bg-white text-tinta border-areia-300'}`}>{t}</button>
        ))}
      </div>
      {ajuda && <p className="text-center text-sm text-tinta/70 mt-3 animate-enter">Vamos ler as telas em voz alta e aumentar as letras.</p>}
      <div className="mt-auto pt-6 space-y-1">
        <Botao disabled={ajuda === null} onClick={onNext}>Continuar ›</Botao>
        <Botao variante="link" onClick={onBack}>Voltar</Botao>
      </div>
    </section>
  )
}
