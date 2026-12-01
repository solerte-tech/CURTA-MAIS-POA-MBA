# Integrações de eventos: situação

O módulo Eventos usa hoje um **catálogo local de exemplo** (`curta-mais-poa/src/catalogo.js`). Nenhuma API externa foi verificada nem autorizada: a disponibilidade, os termos de uso e as chaves de cada fonte precisam ser confirmados antes de ligar.

| Fonte | Situação | O que falta |
|---|---|---|
| Catálogo local (exemplo) | ativo | substituir por dados reais (parceiros / banco) |
| Sympla, Eventim, Ticketmaster, Ingresse | pendente | verificar API oficial, cobertura em Porto Alegre, termos e chave |
| Destino POA, Agenda Porto Alegre, Secretaria da Cultura | pendente | verificar feed/RSS/calendário aberto ou parceria |
| Theatro São Pedro, Casa de Cultura Mario Quintana, Fundação Iberê, Sesc RS | pendente | verificar agenda/feed de cada instituição |
| Grêmio, Internacional | pendente | verificar calendário oficial |
| Cinemark, GNC Cinemas | pendente | verificar programação autorizada |

## Como ligar uma fonte
1. Edite `src/conectores.js`, troque o `pendente(...)` por `{ id, nome, estado: 'ativo', buscar: async () => [...] }`.
2. `buscar` deve devolver eventos no formato do catálogo (id, titulo, desc, categorias, subs, lat, lng, inicio/fim ou dias, gratuito, fonte, status, atualizadoEm).
3. `sincronizar()` já junta as fontes, remove duplicados (título + data + coordenadas) e expira eventos com `fim` no passado.
4. **Chaves privadas nunca vão no front-end.** Para fontes com chave, use uma função de servidor (Supabase Edge Function) que grava no banco; o app só lê do banco.

## Banco de dados
`supabase/schema.sql` traz tabelas, relacionamentos, índices e políticas de segurança (RLS) para Supabase. Ainda **não está conectado** ao app (o projeto é estático no GitHub Pages).

## Pendências
Painel de administração, perfis de parceiros (telas), avaliações de visitantes, login e sincronização automática dependem do banco/servidor.
