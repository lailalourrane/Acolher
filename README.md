# Acolher — Protótipo funcional (Integrantes 2 e 3)

Aplicação front-end desenvolvida com React, TypeScript, Vite, React Router, Tailwind CSS e Lucide React. Os dados são fictícios e as operações são simuladas no navegador, com persistência local via `localStorage` para os dados centrais do protótipo. Não existe back-end nem banco de dados remoto.

## Executar

```bash
npm install
npm run dev
```

Para validar a compilação:

```bash
npm run build
```

## Arquitetura

- `src/pages`: páginas e módulos da aplicação.
- `src/components/layout`: estrutura compartilhada, cabeçalho e navegação lateral.
- `src/contexts/AcolherContext.tsx`: estado compartilhado e operações simuladas de alunos, metas, registros e transições.
- `src/data/mockData.ts`: conjunto inicial de dados fictícios.
- `src/types`: tipos TypeScript usados pelos módulos.
- `src/routes`: definição das rotas.

## Funcionalidades dos integrantes 2 e 3

### Integrante 2 — Gestão de Alunos, Prontuário e Portal da Família

- Listagem de alunos com pesquisa por nome/turma e filtros por turma e nível de suporte.
- Cadastro, edição e exclusão de alunos fictícios.
- Prontuário individual com abas de dados pessoais, visão geral, informações pedagógicas/PEI, comportamento/sensorial, saúde/medicamentos e histórico/documentos.
- Histórico alimentado pelos registros simulados existentes.
- Área de documentos com inclusão/remoção de nomes de documentos fictícios (não realiza upload real de arquivos).
- Portal da Família e Rede Terapêutica com conversa simulada, envio de mensagens, marcação de leitura, cadastro/exclusão de profissionais, autorização/revogação de acesso, agendamento de reunião e edição de ata.

### Integrante 3 — Central de Transição Escolar

- Cadastro de transições para mudança de professor, turma, turno, série ou instituição.
- Pesquisa e filtros por estudante, tipo e status.
- Indicadores de transições ativas, programadas e confirmações pendentes.
- Acompanhamento das etapas, alteração de status e histórico consultável.
- Simulação de envio de notificações e confirmação de recebimento pelo profissional.
- História Social Digital editável para cada transição.
- Cronograma visual editável com etapas de preparação e adaptação.
- Acesso ao prontuário do estudante diretamente pelo registro da transição.

## Observações

Todos os nomes, dados pessoais, informações de saúde, mensagens e profissionais são fictícios. O protótipo não deve ser utilizado para armazenar dados reais de estudantes. As autorizações são apenas demonstrações de interface e não implementam autenticação, controle de acesso ou conformidade jurídica efetiva com a LGPD. Os documentos são representados por nomes, sem envio de arquivos.
