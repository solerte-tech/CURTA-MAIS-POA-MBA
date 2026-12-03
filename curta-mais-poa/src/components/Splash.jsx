import { useEffect } from 'react'
import abertura from '../assets/abertura.jpg'

// Abertura: somente a imagem, em tela cheia.
export default function Splash({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000)
    return () => clearTimeout(t)
  }, [onDone])
  return (
    <div className="relative flex-1 min-h-screen md:min-h-0 overflow-hidden bg-tinta">
      <img src={abertura} alt="Curta Mais Poa. Porto Alegre. Descubra, explore, viva." className="absolute inset-0 w-full h-full object-cover animate-enter" />
    </div>
  )
}
