const itens = [
  { id: 'inicio', nome: 'Início', d: <path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /> },
  { id: 'roteiro', nome: 'Roteiro', d: <><path d="M9 6h11M9 12h11M9 18h11" /><circle cx="4.5" cy="6" r="1.5" /><circle cx="4.5" cy="12" r="1.5" /><circle cx="4.5" cy="18" r="1.5" /></> },
  { id: 'mapa', nome: 'Mapa', d: <><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></> },
  { id: 'eventos', nome: 'Eventos', d: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></> },
]

export default function BarraNavegacao({ aba, onChange }) {
  return (
    <nav aria-label="Navegação principal" className="sticky bottom-0 z-20 bg-white border-t border-black/10 shadow-[0_-4px_12px_rgba(0,0,0,.06)] grid grid-cols-4 pb-[env(safe-area-inset-bottom)] md:rounded-b-[2.5rem]">
      {itens.map((i) => {
        const ativo = aba === i.id
        return (
          <button key={i.id} onClick={() => onChange(i.id)} aria-current={ativo ? 'page' : undefined}
            className={`flex flex-col items-center gap-1 py-2 text-xs font-bold transition duration-150 active:scale-90 ${ativo ? 'text-laranja' : 'text-tinta/60'}`}>
            <span className={`rounded-full px-5 py-1 transition ${ativo ? 'bg-laranja-100' : ''}`}>
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{i.d}</svg>
            </span>
            {i.nome}
          </button>
        )
      })}
    </nav>
  )
}
