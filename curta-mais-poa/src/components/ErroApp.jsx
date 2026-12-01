import { Component } from 'react'
export default class ErroApp extends Component {
  state = { erro: null }
  static getDerivedStateFromError(erro) { return { erro } }
  render() {
    if (!this.state.erro) return this.props.children
    return (
      <div style={{ padding: 24, fontFamily: 'system-ui,sans-serif', color: '#0E2A47', textAlign: 'center' }}>
        <h1>Ops! O app não abriu</h1>
        <p>Toque em “Tentar de novo”. Se continuar, envie esta mensagem para o suporte:</p>
        <pre style={{ whiteSpace: 'pre-wrap', fontSize: 12, textAlign: 'left', background: '#F6EBDA', padding: 12, borderRadius: 12 }}>{String((this.state.erro && this.state.erro.message) || this.state.erro)}</pre>
        <button onClick={() => { try { localStorage.clear() } catch (e) { /* ignora */ } location.reload() }} style={{ marginTop: 16, padding: '12px 24px', border: 0, borderRadius: 16, background: '#D95F1E', color: '#fff', fontWeight: 700, fontSize: 16 }}>Tentar de novo</button>
      </div>
    )
  }
}
