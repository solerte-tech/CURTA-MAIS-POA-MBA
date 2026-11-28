export default function Botao({ variante = 'primario', className = '', ...props }) {
  const base = 'w-full rounded-2xl py-4 font-semibold transition duration-150 active:scale-95 active:brightness-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salvia-700 disabled:opacity-40 disabled:pointer-events-none'
  const estilos = variante === 'primario'
    ? 'bg-salvia-700 text-white shadow-md'
    : 'text-salvia-700 underline underline-offset-4 py-2'
  return <button className={`${base} ${estilos} ${className}`} {...props} />
}
