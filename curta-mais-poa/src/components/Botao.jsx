export default function Botao({ variante = 'primario', className = '', ...props }) {
  const base = 'w-full rounded-2xl py-4 font-bold transition duration-150 active:scale-95 active:brightness-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laranja disabled:opacity-40 disabled:pointer-events-none'
  const estilos = variante === 'primario'
    ? 'bg-gradient-to-r from-laranja to-[#F28A3D] text-white shadow-lg shadow-laranja/30'
    : variante === 'suave' ? 'bg-mar-100 text-tinta border border-mar'
    : 'text-laranja-600 underline underline-offset-4 py-2'
  return <button className={`${base} ${estilos} ${className}`} {...props} />
}
