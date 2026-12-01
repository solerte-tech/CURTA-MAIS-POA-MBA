const nomes = ['Companhia', 'Interesses', 'Cuidado']
export default function Progresso({ atual }) {
  return (
    <ol className="flex gap-2 mb-5" aria-label={`Etapa ${atual + 1} de 3`}>
      {nomes.map((n, i) => (
        <li key={n} className="flex-1">
          <div className={`h-1.5 rounded-full transition-all duration-500 ${i <= atual ? 'bg-gradient-to-r from-laranja to-[#6CCBEA]' : 'bg-areia-200'}`} />
          <p className={`text-xs mt-1 font-bold ${i === atual ? 'text-laranja' : 'text-tinta/50'}`}>{i + 1}. {n}</p>
        </li>
      ))}
    </ol>
  )
}
