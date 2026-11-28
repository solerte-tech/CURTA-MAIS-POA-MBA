import { useEffect } from 'react'
import logo from '../assets/logo.jpg'

export default function Splash({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2500)
    return () => clearTimeout(t)
  }, [onDone])
  return (
    <div className="min-h-screen grid place-items-center bg-white">
      <img src={logo} alt="Curta Mais Poa" className="w-80 max-w-[85%] animate-enter" />
    </div>
  )
}
