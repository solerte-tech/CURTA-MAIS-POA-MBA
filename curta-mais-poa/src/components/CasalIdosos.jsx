const L = '#4A3428'   // contorno marrom, igual às ilustrações do Início
const Membro = ({ d, cor, w = 17 }) => (<><path d={d} stroke={L} strokeWidth={w + 3} strokeLinecap="round" fill="none" /><path d={d} stroke={cor} strokeWidth={w} strokeLinecap="round" fill="none" /></>)
const Mao = ({ x, y }) => <circle cx={x} cy={y} r="6.5" fill="#F6D9BF" stroke={L} strokeWidth="2" />
const Oculos = ({ x }) => (<g fill="none" stroke={L} strokeWidth="2"><circle cx={x - 8} cy="76" r="7" /><circle cx={x + 8} cy="76" r="7" /><path d={`M${x - 1} 75h2`} /></g>)

export default function CasalIdosos({ className = '' }) {
  return (
    <svg viewBox="0 0 300 290" className={className} role="img" aria-label="Casal de idosos passeando de mãos dadas, sorrindo">
      <circle cx="118" cy="120" r="102" fill="#D58E67" opacity=".9" />
      <circle cx="222" cy="196" r="68" fill="#EBD2AB" opacity=".9" />
      <ellipse cx="38" cy="214" rx="24" ry="18" fill="#E9C3A0" opacity=".85" />
      {/* pernas */}
      <Membro d="M98 192 L82 262" cor="#C9923F" w={21} /><Membro d="M124 192 L136 258" cor="#C9923F" w={21} />
      <Membro d="M178 194 L164 262" cor="#D4C3A8" w={23} /><Membro d="M206 194 L216 260" cor="#D4C3A8" w={23} />
      <ellipse cx="80" cy="268" rx="13" ry="6.5" fill="#F4F1EA" stroke={L} strokeWidth="2" /><ellipse cx="140" cy="264" rx="13" ry="6.5" fill="#F4F1EA" stroke={L} strokeWidth="2" />
      <ellipse cx="162" cy="268" rx="14" ry="6.5" fill="#5A5A66" stroke={L} strokeWidth="2" /><ellipse cx="220" cy="266" rx="14" ry="6.5" fill="#5A5A66" stroke={L} strokeWidth="2" />
      {/* bengala */}
      <path d="M229 186 L233 268" stroke={L} strokeWidth="5" strokeLinecap="round" /><path d="M229 186 L233 268" stroke="#9A6B3F" strokeWidth="3" strokeLinecap="round" />
      <path d="M221 186 Q229 176 237 186" stroke={L} strokeWidth="5" strokeLinecap="round" fill="none" /><path d="M221 186 Q229 176 237 186" stroke="#9A6B3F" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* vovó */}
      <Membro d="M86 120 Q68 148 71 180" cor="#B4553E" /><Mao x="71" y="185" />
      <path d="M84 112 Q110 100 138 112 L144 194 Q112 204 80 194 Z" fill="#B4553E" stroke={L} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M112 106 L112 196" stroke={L} strokeWidth="1.6" opacity=".5" />
      <Membro d="M136 120 Q150 152 158 187" cor="#B4553E" />
      <path d="M94 106 Q112 124 130 106 Q112 98 94 106Z" fill="#1B8DB0" stroke={L} strokeWidth="2" />
      <circle cx="112" cy="40" r="12" fill="#E8E8ED" stroke={L} strokeWidth="2" />
      <ellipse cx="112" cy="76" rx="22" ry="25" fill="#FBE7D3" stroke={L} strokeWidth="2.5" />
      <path d="M88 74 Q88 48 112 48 Q136 48 136 74 Q124 58 112 58 Q100 58 88 74Z" fill="#E8E8ED" stroke={L} strokeWidth="2.5" strokeLinejoin="round" />
      <Oculos x={112} />
      <circle cx="104" cy="77" r="1.8" fill={L} /><circle cx="120" cy="77" r="1.8" fill={L} />
      <circle cx="97" cy="88" r="4.5" fill="#F29A8F" opacity=".55" /><circle cx="127" cy="88" r="4.5" fill="#F29A8F" opacity=".55" />
      <path d="M104 90 Q112 98 120 90" stroke={L} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* vovô */}
      <Membro d="M170 120 Q158 152 164 188" cor="#A84A35" />
      <Membro d="M214 120 Q230 150 229 184" cor="#A84A35" />
      <path d="M168 112 Q192 102 216 112 L220 198 Q192 206 166 198 Z" fill="#A84A35" stroke={L} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M181 108 L192 126 L203 108 Z" fill="#fff" stroke={L} strokeWidth="2" strokeLinejoin="round" />
      <Mao x="164" y="190" /><Mao x="229" y="188" /><Mao x="161" y="187" />
      <ellipse cx="171" cy="74" rx="6" ry="11" fill="#F2F2F4" stroke={L} strokeWidth="2" /><ellipse cx="213" cy="74" rx="6" ry="11" fill="#F2F2F4" stroke={L} strokeWidth="2" />
      <ellipse cx="192" cy="76" rx="22" ry="25" fill="#FBE7D3" stroke={L} strokeWidth="2.5" />
      <path d="M170 64 Q192 40 214 64 Q192 52 170 64Z" fill="#F2F2F4" stroke={L} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M173 88 Q192 124 211 88 Q205 100 192 100 Q179 100 173 88Z" fill="#F2F2F4" stroke={L} strokeWidth="2.3" strokeLinejoin="round" />
      <Oculos x={192} />
      <circle cx="184" cy="77" r="1.8" fill={L} /><circle cx="200" cy="77" r="1.8" fill={L} />
      <path d="M184 93 Q192 104 200 93" stroke={L} strokeWidth="2.2" strokeLinecap="round" fill="#fff" />
      {/* corações */}
      <path d="M150 52c-5-8-16 0-8 9l8 8 8-8c8-9-3-17-8-9z" fill="#D95F1E" stroke={L} strokeWidth="1.8" />
      <path d="M168 30c-3-5-10 0-5 6l5 5 5-5c5-6-2-11-5-6z" fill="#F9B343" stroke={L} strokeWidth="1.5" />
    </svg>
  )
}
