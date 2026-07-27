# Manual TEA + IA

Protótipo acadêmico de um sistema de suporte à decisão para auditoria de
solicitações terapêuticas relacionadas ao TEA.

O sistema usa somente dados fictícios e não substitui avaliação médica, não
diagnostica, não prescreve e não produz autorização ou negativa definitiva.

## Stack

- Next.js com App Router
- TypeScript
- Tailwind CSS
- Zod
- Vitest
- Supabase e OpenAI previstos para fases posteriores

## Execução local

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Verificações

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Organização

- `app/`: páginas e endpoints HTTP
- `components/`: interface compartilhada
- `modules/`: regras e responsabilidades por domínio
- `lib/`: integrações externas
- `config/`: navegação, ambiente e dados demonstrativos
- `tests/`: testes automatizados e futuros casos fictícios
- `supabase/`: futuras migrações e dados iniciais

## Estado atual

A fundação navegável e o modo demonstrativo local estão prontos. Upload,
persistência, autenticação real, extração de PDFs, RAG e análise por IA ainda não
estão conectados.
