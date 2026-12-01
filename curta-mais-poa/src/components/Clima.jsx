import { useEffect, useState } from 'react'

const URL_CLIMA = 'https://api.open-meteo.com/v1/forecast?latitude=-30.03&longitude=-51.23&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,sunset&timezone=America%2FSao_Paulo'
export const icone = (c) => (c === 0 ? '☀️' : c <= 2 ? '⛅' : c === 3 ? '☁️' : c <= 48 ? '🌫️' : c <= 67 ? '🌧️' : c <= 77 ? '❄️' : c <= 82 ? '🌦️' : '⛈️')
let cache

export function useClima() {
  const [d, setD] = useState(cache)
  const [erro, setErro] = useState(false)
  useEffect(() => {
    if (cache) return
    fetch(URL_CLIMA).then((r) => r.json()).then((j) => { cache = j; setD(j) }).catch(() => setErro(true))
  }, [])
  return { d, erro }
}

export default function Clima() {
  const { d, erro } = useClima()
  if (erro) return <p className="mt-4 text-center text-sm text-tinta/70">Clima indisponível agora. Verifique sua internet.</p>
  if (!d) return <p className="mt-4 text-center text-sm text-tinta/70">Carregando o clima…</p>
  const dia = (s) => new Date(s + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')
  return (
    <div className="mt-4">
      <p className="mx-auto w-fit rounded-full bg-laranja-100 text-laranja-700 px-4 py-2 text-sm font-bold">
        {icone(d.current.weather_code)} {Math.round(d.current.temperature_2m)}° agora · Pôr do sol {d.daily.sunset[0].slice(11, 16)}
      </p>
      <h2 className="font-semibold text-lg mt-4 mb-2">Clima em Porto Alegre, semana completa</h2>
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
        {d.daily.time.map((t, i) => (
          <div key={t} className="shrink-0 w-16 rounded-2xl bg-white border border-black/10 shadow-md py-3 text-center">
            <p className="text-xs font-bold uppercase text-tinta/70">{dia(t)}</p>
            <p className="text-2xl my-1" aria-hidden>{icone(d.daily.weather_code[i])}</p>
            <p className="text-sm font-bold">{Math.round(d.daily.temperature_2m_max[i])}°</p>
            <p className="text-xs text-tinta/60">{Math.round(d.daily.temperature_2m_min[i])}°</p>
          </div>
        ))}
      </div>
    </div>
  )
}
