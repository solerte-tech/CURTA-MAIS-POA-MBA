const Chip = ({ on, ...p }) => (
  <button aria-pressed={on} {...p} className={`px-4 py-3 rounded-full text-base font-semibold border-2 transition duration-150 active:scale-95 ${on ? 'bg-laranja text-white border-laranja shadow' : 'bg-white border-areia-300 text-tinta'}`} />
)
const Bloco = ({ titulo, children }) => (
  <div className="bg-white rounded-2xl border border-black/10 shadow-md p-4 mt-3"><p className="font-semibold mb-2">{titulo}</p>{children}</div>
)
const campo = 'w-full rounded-xl border-2 border-areia-300 bg-white px-3 py-3 text-base focus:outline-none focus:border-laranja'
const orcamentos = ['Até R$ 300', 'R$ 300 a 800', 'R$ 800 a 1.500', 'Acima de R$ 1.500', 'Ainda não sei']
const transportes = [['🚗', 'Carro'], ['✈️', 'Avião'], ['🚌', 'Ônibus'], ['📱', 'Aplicativo'], ['🚲', 'Moto ou bike']]

export default function DadosViagem({ viagem: v, setViagem }) {
  const set = (k, x) => setViagem((s) => ({ ...s, [k]: x }))
  const noites = v.chegada && v.saida ? Math.round((new Date(v.saida) - new Date(v.chegada)) / 864e5) : null
  const feitos = [v.chegada && v.saida && noites >= 0, true, v.orcamento, v.transporte, v.principal === true || (v.principal === false && v.proximo.trim())].filter(Boolean).length
  return (
    <div className="mt-6">
      <h2 className="text-2xl font-medium">Dados da viagem</h2>
      <p className="text-tinta/80 mt-1">Conte como será sua viagem para ajustarmos o roteiro.</p>
      <div className="mt-3 h-2 rounded-full bg-areia-200" aria-label={`${feitos} de 5 itens preenchidos`}>
        <div className="h-2 rounded-full bg-gradient-to-r from-laranja to-[#6CCBEA] transition-all duration-500" style={{ width: `${feitos * 20}%` }} />
      </div>
      <Bloco titulo="Quando você vem?">
        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm font-semibold">Chegada<input type="date" className={campo + ' mt-1'} value={v.chegada} onChange={(e) => set('chegada', e.target.value)} /></label>
          <label className="text-sm font-semibold">Saída<input type="date" className={campo + ' mt-1'} min={v.chegada} value={v.saida} onChange={(e) => set('saida', e.target.value)} /></label>
        </div>
        {noites !== null && (noites < 0
          ? <p className="mt-2 text-sm font-semibold text-laranja-700">A saída precisa ser depois da chegada.</p>
          : <p className="mt-2 text-sm font-semibold text-laranja-700">{noites === 0 ? 'Bate e volta' : `${noites} noite${noites > 1 ? 's' : ''} em Porto Alegre`}</p>)}
      </Bloco>
      <Bloco titulo="Quantas pessoas?">
        <div className="flex items-center justify-center gap-6">
          <button aria-label="Menos uma pessoa" onClick={() => set('pessoas', Math.max(1, v.pessoas - 1))} className="w-12 h-12 rounded-full bg-areia-200 text-2xl font-bold active:scale-90 transition">−</button>
          <span className="text-3xl font-extrabold w-10 text-center" aria-live="polite">{v.pessoas}</span>
          <button aria-label="Mais uma pessoa" onClick={() => set('pessoas', Math.min(30, v.pessoas + 1))} className="w-12 h-12 rounded-full bg-laranja text-white text-2xl font-bold active:scale-90 transition">+</button>
        </div>
      </Bloco>
      <Bloco titulo="Orçamento estimado">
        <div className="flex flex-wrap gap-2">{orcamentos.map((o) => <Chip key={o} on={v.orcamento === o} onClick={() => set('orcamento', o)}>{o}</Chip>)}</div>
      </Bloco>
      <Bloco titulo="Meio de transporte">
        <div className="flex flex-wrap gap-2">{transportes.map(([i, t]) => <Chip key={t} on={v.transporte === t} onClick={() => set('transporte', t)}><span aria-hidden>{i}</span> {t}</Chip>)}</div>
      </Bloco>
      <Bloco titulo="Porto Alegre é seu destino principal?">
        <div className="grid grid-cols-2 gap-3">
          <Chip on={v.principal === true} onClick={() => setViagem((s) => ({ ...s, principal: true, proximo: '' }))}>Sim</Chip>
          <Chip on={v.principal === false} onClick={() => set('principal', false)}>Não, estou de passagem</Chip>
        </div>
        {v.principal === true && <p className="mt-3 text-sm font-semibold text-laranja-700">Destino principal: Porto Alegre ✓</p>}
        {v.principal === false && (
          <label className="block mt-3 text-sm font-semibold animate-enter">Qual é o seu próximo destino?
            <input className={campo + ' mt-1'} placeholder="Ex.: Gramado, Florianópolis…" value={v.proximo} onChange={(e) => set('proximo', e.target.value)} />
          </label>
        )}
      </Bloco>
    </div>
  )
}
