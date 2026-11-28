import { perfis, temas } from '../data'
import Botao from './Botao'

export default function Resumo({ perfilId, selecoes, onBack, onReset }) {
  const perfil = perfis.find((p) => p.id === perfilId)
  return (
    <section className="px-6 pt-16 pb-6 flex flex-col min-h-screen bg-white">
      <h1 className="text-[1.9rem] leading-tight font-medium text-center">Seu perfil de passeio</h1>
      <div className="mt-8 bg-white rounded-2xl shadow-md border border-black/10 p-5 flex items-center gap-4">
        <img src={perfil?.img} alt="" className="h-20 w-24 object-contain" />
        <div><p className="text-sm text-tinta/70">Companhia de hoje</p><p className="font-bold text-lg">{perfil?.titulo}</p></div>
      </div>
      <div className="mt-4 space-y-3">
        {temas.filter((t) => selecoes[t.id]).map((t) => (
          <div key={t.id} className="bg-white rounded-2xl shadow-md border border-black/10 p-5">
            <p className="font-medium text-lg mb-2 flex items-center gap-3"><img src={t.img} alt="" className="h-10 w-12 object-contain" />{t.titulo}</p>
            <div className="flex flex-wrap gap-2">
              {selecoes[t.id].map((o) => <span key={o} className="px-3 py-1 rounded-full text-sm bg-terracota-100 text-terracota font-medium">{o}</span>)}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-8 space-y-1">
        <Botao onClick={onReset}>Recomeçar</Botao>
        <Botao variante="link" onClick={onBack}>Ajustar interesses</Botao>
      </div>
    </section>
  )
}
