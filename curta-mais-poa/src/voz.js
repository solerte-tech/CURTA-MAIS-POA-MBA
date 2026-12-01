// Voz: usa as vozes pt-BR gratuitas do próprio aparelho/navegador (Web Speech API).
export const suportaFala = typeof window !== 'undefined' && 'speechSynthesis' in window
const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)
export const suportaVoz = !!SR

function melhorVoz() {
  const vs = speechSynthesis.getVoices().filter((v) => /^pt/i.test(v.lang))
  const nota = (v) => (/natural|online/i.test(v.name) ? 4 : 0) + (/google/i.test(v.name) ? 3 : 0)
    + (/luciana|francisca|antonio|thalita|felipe|fernanda|joana/i.test(v.name) ? 2 : 0) + (/BR/i.test(v.lang) ? 1 : 0)
  return vs.sort((a, b) => nota(b) - nota(a))[0]
}
export function falar(texto) {
  if (!suportaFala || !texto) return
  speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(texto)
  const v = melhorVoz()
  if (v) u.voice = v
  u.lang = 'pt-BR'; u.rate = 0.92; u.pitch = 1
  speechSynthesis.speak(u)
}
export const parar = () => suportaFala && speechSynthesis.cancel()
export function ouvir(onTexto, onFim, onErro) {
  const r = new SR()
  r.lang = 'pt-BR'; r.interimResults = false
  r.onresult = (e) => onTexto(e.results[0][0].transcript)
  r.onerror = (e) => onErro(e.error)
  r.onend = onFim
  r.start()
}
