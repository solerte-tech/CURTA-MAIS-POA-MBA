import { perfis } from '../data'
import Botao from './Botao'
import Onda from './Onda'

export default function SelecaoPerfil({ valor, onChange, onNext }) {
  return (
    <section className="px-6 pt-16 pb-6 flex flex-col min-h-screen bg-white">
      <h1 className="text-[1.9rem] leading-tight font-medium text-center">Qual é a companhia de hoje?</h1>
      <Onda />
      <p className="text-center mt-4 text-lg text-tinta/90">Escolha o formato do passeio para ajustarmos suas sugestões.</p>
      <div className="grid grid-cols-2 gap-4 mt-6">
        {perfis.map((p) => {
          const ativo = valor === p.id
          return (
            <button key={p.id} aria-pressed={ativo} onClick={() => onChange(p.id)}
              className={`bg-white rounded-2xl pt-3 pb-3 px-2 flex flex-col items-center gap-2 border transition duration-150 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-salvia-700 ${ativo ? 'border-salvia-700 ring-2 ring-salvia-700 shadow-lg' : 'border-black/10 shadow-md'}`}>
              <span className="h-28 w-full grid place-items-center"><img src={p.img} alt="" className="max-h-28 max-w-[90%] object-contain" /></span>
              <span className="text-lg font-medium">{p.titulo}</span>
            </button>
          )
        })}
      </div>
      <div className="mt-auto pt-6 space-y-1">
        <Botao disabled={!valor} onClick={onNext}>Avançar</Botao>
        <Botao variante="link" onClick={() => {}}>Gerenciar perfis</Botao>
      </div>
    </section>
  )
}
