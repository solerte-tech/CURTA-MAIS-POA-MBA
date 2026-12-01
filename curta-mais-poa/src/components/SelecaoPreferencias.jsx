import { temas } from '../data'
import Botao from './Botao'
import Progresso from './Progresso'
import Onda from './Onda'

export default function SelecaoPreferencias({ selecoes, setSelecoes, aberto, setAberto, onBack, onNext }) {
  const tema = temas.find((t) => t.id === aberto)
  const total = Object.values(selecoes).flat().length

  const alternar = (temaId, opcao) =>
    setSelecoes((atual) => {
      const lista = atual[temaId] || []
      const nova = lista.includes(opcao) ? lista.filter((o) => o !== opcao) : [...lista, opcao]
      const { [temaId]: _, ...resto } = atual
      return nova.length ? { ...resto, [temaId]: nova } : resto
    })

  return (
    <section className="px-6 pt-6 pb-6 flex flex-col flex-1 fundo-sol">
      <Progresso atual={1} />
      <h1 className="text-[1.9rem] leading-tight font-medium text-center">O que vamos curtir?</h1>
      <Onda />
      <p className="text-center mt-4 text-lg text-tinta/90">Selecione seus interesses para personalizarmos as dicas.</p>
      <div className="grid grid-cols-2 gap-4 mt-6">
        {temas.map((t) => {
          const qtd = (selecoes[t.id] || []).length
          return (
            <button key={t.id} aria-expanded={aberto === t.id} onClick={() => setAberto(aberto === t.id ? null : t.id)}
              className={`relative rounded-2xl pt-3 pb-3 px-2 flex flex-col items-center gap-2 shadow-md transition duration-150 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-laranja ${aberto === t.id ? 'bg-areia-300 ring-2 ring-laranja' : qtd > 0 ? 'bg-areia-300' : 'bg-areia-200'}`}>
              {qtd > 0 && <span className="absolute top-2 right-2 bg-laranja text-white text-xs font-bold rounded-full w-6 h-6 grid place-items-center">{qtd}</span>}
              <span className="h-28 w-full grid place-items-center"><img src={t.img} alt="" className="max-h-28 max-w-[90%] object-contain" /></span>
              <span className="text-lg font-medium text-center leading-tight">{t.titulo}</span>
            </button>
          )
        })}
      </div>
      {tema && (
        <div key={tema.id} className="animate-enter mt-5 bg-white rounded-2xl p-4 shadow-md border border-black/10">
          <h2 className="font-bold mb-3">{tema.titulo}</h2>
          <div className="flex flex-wrap gap-2">
            {tema.opcoes.map((o) => {
              const marcado = (selecoes[tema.id] || []).includes(o)
              return (
                <button key={o} aria-pressed={marcado} onClick={() => alternar(tema.id, o)}
                  className={`px-3 py-2 rounded-full text-sm font-medium border transition duration-150 active:scale-95 ${marcado ? 'bg-laranja text-white border-laranja' : 'bg-white border-areia-300'}`}>
                  {marcado ? '✓ ' : ''}{o}
                </button>
              )
            })}
          </div>
        </div>
      )}
      <div className="mt-auto pt-8 space-y-1">
        <Botao disabled={!total} onClick={onNext}>Confirmar e continuar</Botao>
        <Botao variante="link" onClick={onBack}>Voltar</Botao>
      </div>
    </section>
  )
}
