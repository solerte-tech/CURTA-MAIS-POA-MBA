import Botao from './Botao'
import Progresso from './Progresso'

function Ilustracao() {
  return (
    <svg viewBox="0 0 320 190" className="w-full max-w-[15rem] mx-auto" role="img" aria-label="Casal de idosos passeando de mãos dadas ao pôr do sol">
      <circle cx="238" cy="70" r="46" fill="#F9B343" />
      <path d="M0 150Q80 120 160 140T320 135V190H0Z" fill="#EFDFC8" />
      <path d="M205 165h75M222 176h45" stroke="#1B8DB0" strokeWidth="3" strokeLinecap="round" />
      <rect x="107" y="128" width="10" height="36" rx="4" fill="#0E2A47" /><rect x="123" y="128" width="10" height="36" rx="4" fill="#0E2A47" />
      <rect x="102" y="88" width="36" height="46" rx="14" fill="#D95F1E" />
      <circle cx="120" cy="72" r="15" fill="#F2C9A0" /><path d="M105 70a15 15 0 0 1 30 0c-6-6-24-6-30 0z" fill="#EDEDED" />
      <path d="M146 110v54" stroke="#0E2A47" strokeWidth="3" strokeLinecap="round" /><path d="M136 104l24 8" stroke="#D95F1E" strokeWidth="9" strokeLinecap="round" />
      <path d="M160 94h32l8 70h-48z" fill="#1B8DB0" />
      <circle cx="176" cy="78" r="14" fill="#F2C9A0" /><circle cx="176" cy="62" r="8" fill="#EDEDED" /><path d="M162 78a14 14 0 0 1 28 0c-6-8-22-8-28 0z" fill="#EDEDED" />
      <path d="M150 38c-6-9-20 0-10 10l10 9 10-9c10-10-4-19-10-10z" fill="#D95F1E" />
    </svg>
  )
}

export default function Cuidado({ ajuda, onAjuda, onNext, onBack }) {
  return (
    <section className="px-6 pt-6 pb-6 flex flex-col flex-1 fundo-sol">
      <Progresso atual={2} />
      <Ilustracao />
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
