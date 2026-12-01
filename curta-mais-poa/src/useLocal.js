import { useState } from 'react'
// useState que lembra o valor no aparelho (falha em silêncio se o navegador bloquear).
export function useLocal(chave, inicial) {
  const [v, setV] = useState(() => { try { const s = localStorage.getItem(chave); return s ? JSON.parse(s) : inicial } catch { return inicial } })
  const set = (x) => setV((a) => { const n = typeof x === 'function' ? x(a) : x; try { localStorage.setItem(chave, JSON.stringify(n)) } catch { /* ignora */ } return n })
  return [v, set]
}
