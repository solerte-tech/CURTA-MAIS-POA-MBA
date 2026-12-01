import { createPortal } from 'react-dom'
import { temas } from '../data'
import Botao from './Botao'
import Onda from './Onda'
import Progresso from './Progresso'

export default function SelecaoPreferencias({ selecoes, setSelecoes, aberto, setAberto, onBack, onNext }) {
  const tema = temas.find((t) => t.id === aberto)
  const total = Object.values(selecoes).flat().length
  const marcados = tema ? selecoes[tema.id] || [] : []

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
      <p className="text-center mt-4 text-lg text-tinta/90">Toque em um tema e escolha os lugares que combinam com você.</p>
      <div className="grid grid-cols-2 gap-4 mt-6">
        {temas.map((t) => {
          const qtd = (selecoes[t.id] || []).length
          return (
            <button key={t.id} aria-haspopup="dialog" onClick={() => setAberto(t.id)}
              className={`relative rounded-2xl pt-3 pb-3 px-2 flex flex-col items-center gap-2 shadow-md transition duration-150 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-laranja ${qtd > 0 ? 'bg-areia-300 ring-2 ring-laranja' : 'bg-areia-200'}`}>
              <span className={`absolute top-2 right-2 rounded-full text-xs font-bold min-w-6 h-6 px-1 grid place-items-center ${qtd > 0 ? 'bg-laranja text-white' : 'bg-white text-laranja border border-laranja'}`}>{qtd > 0 ? qtd : '＋'}</span>
              <span className="h-28 w-full grid place-items-center"><img src={t.img} alt="" className="max-h-28 max-w-[90%] object-contain" /></span>
              <span className="text-lg font-medium text-center leading-tight">{t.titulo}</span>
              <span className="text-xs font-bold text-laranja-700">{qtd > 0 ? `${qtd} escolhido${qtd > 1 ? 's' : ''}` : 'Toque para escolher'}</span>
            </button>
          )
        })}
      </div>
      <div className="mt-auto pt-8 space-y-1">
        <Botao disabled={!total} onClick={onNext}>Confirmar e continuar</Botao>
        <Botao variante="link" onClick={onBack}>Voltar</Botao>
      </div>

      {tema && createPortal(
        <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true" aria-label={tema.titulo}>
          <button aria-label="Fechar" className="absolute inset-0 bg-black/50" onClick={() => setAberto(null)} />
          <div className="relative w-full max-w-md bg-white rounded-t-3xl shadow-2xl px-5 pt-3 pb-6 animate-enter max-h-[88vh] overflow-y-auto">
            <div className="mx-auto h-1.5 w-12 rounded-full bg-areia-300 mb-3" />
            <div className="flex items-center gap-3">
              <img src={tema.img} alt="" className="h-14 w-16 object-contain" />
              <div className="flex-1"><h2 className="text-xl font-extrabold leading-tight">{tema.titulo}</h2><p className="text-sm text-tinta/70">Toque nos lugares que você quer visitar</p></div>
              <button aria-label="Fechar" onClick={() => setAberto(null)} className="w-10 h-10 rounded-full bg-areia-200 font-bold active:scale-90 transition">✕</button>
            </div>
            <div className="grid gap-2 mt-4">
              {tema.opcoes.map((o) => {
                const on = marcados.includes(o)
                return (
                  <button key={o} aria-pressed={on} onClick={() => alternar(tema.id, o)}
                    className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-4 text-left font-semibold transition duration-150 active:scale-[.98] ${on ? 'border-laranja bg-laranja-100' : 'border-areia-300 bg-white'}`}>
                    <span>{o}</span>
                    <span className={`w-7 h-7 shrink-0 rounded-full grid place-items-center font-bold text-sm ${on ? 'bg-laranja text-white' : 'border-2 border-areia-300 text-transparent'}`}>✓</span>
                  </button>
                )
              })}
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              <Botao variante="suave" onClick={() => setSelecoes((s) => ({ ...s, [tema.id]: tema.opcoes }))}>Marcar todos</Botao>
              <Botao onClick={() => setAberto(null)}>Pronto ✓{marcados.length ? ` (${marcados.length})` : ''}</Botao>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </section>
  )
}
