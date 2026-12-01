import { perfis } from '../data'
import Botao from './Botao'
import Progresso from './Progresso'
import Onda from './Onda'

export default function SelecaoPerfil({ valor, onChange, onNext }) {
  return (
    <section className="px-6 pt-6 pb-6 flex flex-col flex-1 fundo-sol">
      <Progresso atual={0} />
      <h1 className="text-[1.9rem] leading-tight font-medium text-center">Qual é a companhia de hoje?</h1>
      <Onda />
      <p className="text-center mt-4 text-lg text-tinta/90">Escolha o formato do passeio para ajustarmos suas sugestões.</p>
      <div className="grid grid-cols-2 gap-4 mt-6">
        {perfis.map((p) => {
          const ativo = valor === p.id
          return (
            <button key={p.id} aria-pressed={ativo} onClick={() => onChange(p.id)}
              className={`bg-white rounded-2xl pt-3 pb-3 px-2 flex flex-col items-center gap-2 border transition duration-150 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-laranja ${ativo ? 'border-laranja ring-2 ring-laranja shadow-lg' : 'border-black/10 shadow-md'}`}>
              <span className="h-28 w-full grid place-items-center"><img src={p.img} alt="" className="max-h-28 max-w-[90%] object-contain" /></span>
              <span className="text-lg font-medium">{p.titulo}</span>
            </button>
          )
        })}
      </div>
      <div className="mt-auto pt-6">
        <Botao disabled={!valor} onClick={onNext}>Avançar</Botao>
      </div>
    </section>
  )
}
