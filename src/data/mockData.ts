import type {
  Aluno,
  MetaPEI,
  RegistroRapido,
  RegistroCrise,
  TransicaoEscolar,
} from '../types';

export const alunosIniciais: Aluno[] = [
  {
    id: '1',
    nome: 'Pedro Henrique Silva',
    turma: '4º Ano A',
    turno: 'Manhã',
    nivelSuporte: 1,
    comunicacao: 'Comunicação Verbal',
    engajamento: 'Alto',
    indiceInclusao: 88,
    statusPei: 'Em andamento',
    necessidades: [
      'Apoio para transições de atividades',
      'Prefere instruções visuais e diretas',
    ],
    estrategiasEficazes: [
      'Uso de rotina visual estruturada',
      'Antecipação de mudanças de ambiente',
      'Reforço positivo e incentivo',
    ],
    gatilhosSensoriais: ['Som alto', 'Mudança inesperada na rotina'],
    medicamentosECuidados:
      'Sem uso de medicação contínua na escola. Em caso de crise, encaminhar à sala de atendimento.',
  },
  {
    id: '2',
    nome: 'Lucas Pereira',
    turma: '4º Ano A',
    turno: 'Manhã',
    nivelSuporte: 2,
    comunicacao: 'Verbal com apoio visual',
    engajamento: 'Médio',
    indiceInclusao: 76,
    statusPei: 'Em andamento',
    necessidades: [
      'Intervalos curtos para regulação sensorial',
      'Mediação em atividades em grupo',
    ],
    estrategiasEficazes: [
      'Uso de abafadores em momentos de barulho',
      'Atividades divididas em etapas menores',
    ],
    gatilhosSensoriais: ['Ambiente muito movimentado', 'Luz fluorescente forte'],
    medicamentosECuidados: 'Risperidona 0,5mg (uso domiciliar noturno).',
  },
  {
    id: '3',
    nome: 'Sofia Mendes',
    turma: '5º Ano A',
    turno: 'Manhã',
    nivelSuporte: 1,
    comunicacao: 'Comunicação Verbal',
    engajamento: 'Alto',
    indiceInclusao: 92,
    statusPei: 'Concluído',
    necessidades: ['Tempo estendido em avaliações escritas'],
    estrategiasEficazes: [
      'Enunciados objetivos',
      'Uso de interesses em ciências nas atividades',
    ],
    gatilhosSensoriais: ['Sinal sonoro alto do recreio'],
    medicamentosECuidados: 'Sem uso de medicação contínua.',
  },
  {
    id: '4',
    nome: 'Mateus Oliveira',
    turma: '5º Ano A',
    turno: 'Tarde',
    nivelSuporte: 2,
    comunicacao: 'PECS / CAA',
    engajamento: 'Médio',
    indiceInclusao: 80,
    statusPei: 'Em revisão',
    necessidades: [
      'Prancha de comunicação alternativa',
      'Acompanhamento de auxiliar em sala',
    ],
    estrategiasEficazes: [
      'Pictogramas de rotina na carteira',
      'Atividades táteis e concretas',
    ],
    gatilhosSensoriais: ['Texturas ásperas', 'Troca de professor sem aviso'],
    medicamentosECuidados: 'Acompanhamento com fonoaudiologia às quartas.',
  },
  {
    id: '5',
    nome: 'Beatriz Almeida',
    turma: '4º Ano B',
    turno: 'Tarde',
    nivelSuporte: 1,
    comunicacao: 'Comunicação Verbal',
    engajamento: 'Alto',
    indiceInclusao: 85,
    statusPei: 'Concluído',
    necessidades: ['Apoio na interpretação de linguagem figurada'],
    estrategiasEficazes: [
      'Explicações literais e exemplos práticos',
      'Monitoria em dupla',
    ],
    gatilhosSensoriais: ['Som alto'],
    medicamentosECuidados: 'Sem uso de medicação contínua.',
  },
];

export const metasPeiIniciais: MetaPEI[] = [
  {
    id: 'm1',
    alunoId: '1',
    disciplina: 'Português',
    objetivo: 'Ler e compreender textos curtos.',
    progresso: 100,
    status: 'Alcançada',
    bimestre: '4º Bim',
    ultimaAtualizacao: '18/11/2026',
  },
  {
    id: 'm2',
    alunoId: '1',
    disciplina: 'Matemática',
    objetivo: 'Resolver operações de adição e subtração.',
    progresso: 75,
    status: 'Em andamento',
    bimestre: '4º Bim',
    ultimaAtualizacao: '17/11/2026',
  },
  {
    id: 'm3',
    alunoId: '2',
    disciplina: 'Ciências',
    objetivo: 'Identificar os seres vivos e não vivos.',
    progresso: 50,
    status: 'Em revisão',
    bimestre: '3º Bim',
    ultimaAtualizacao: '15/11/2026',
  },
  {
    id: 'm4',
    alunoId: '3',
    disciplina: 'História',
    objetivo: 'Reconhecer fatos importantes do tempo passado.',
    progresso: 100,
    status: 'Alcançada',
    bimestre: '4º Bim',
    ultimaAtualizacao: '12/11/2026',
  },
  {
    id: 'm5',
    alunoId: '5',
    disciplina: 'Português',
    objetivo: 'Produzir pequenos parágrafos com apoio visual.',
    progresso: 100,
    status: 'Alcançada',
    bimestre: '3º Bim',
    ultimaAtualizacao: '10/11/2026',
  },
];

export const registrosRapidosIniciais: RegistroRapido[] = [
  {
    id: 'r1',
    alunoId: '1',
    tipo: 'Gatilho Sensorial',
    observado: ['Som alto', 'Ambiente muito movimentado'],
    observacao: 'Ficou agitado durante a saída para o intervalo.',
    local: 'Pátio',
    dataHora: '16/11/2026 • 15:20',
    autor: 'Juliana Martins',
  },
  {
    id: 'r2',
    alunoId: '3',
    tipo: 'Comportamento Positivo',
    observado: ['Participação em grupo'],
    observacao: 'Apresentou trabalho de ciências com tranquilidade.',
    local: 'Sala 205',
    dataHora: '18/11/2026 • 09:40',
    autor: 'Prof. Gabriel Santos',
  },
];

export const crisesIniciais: RegistroCrise[] = [
  {
    id: 'c1',
    alunoId: '2',
    local: 'Sala de Aula',
    data: '2026-11-19',
    horaInicio: '10:15',
    intensidade: 'Moderada',
    duracaoMinutos: 15,
    descricao: 'Desregulação após barulho repentino de obra próxima à sala.',
  },
  {
    id: 'c2',
    alunoId: '4',
    local: 'Refeitório',
    data: '2026-11-20',
    horaInicio: '14:30',
    intensidade: 'Leve',
    duracaoMinutos: 8,
    descricao: 'Desconforto com mudança no cardápio e ruído elevado.',
  },
];

export const transicoesIniciais: TransicaoEscolar[] = [
  {
    id: 't1',
    alunoId: '1',
    tipo: 'Mudança de Professor',
    professorAnterior: 'Laura M.',
    novoProfessor: 'Gabriel S.',
    dataPrevista: '25/11/2026',
    status: 'Em andamento',
    confirmacaoLeitura: true,
  },
];


// Alterações

export const mensagensIniciais = [
    {
        id: 1,
        alunoId: '1',
        autor: 'Prof. Gabriel Santos',
        perfil: 'Escola',
        texto: 'Olá! Hoje Pedro participou muito bem da atividade. Ele usou a rotina visual de forma muito independente.',
        hora: '14:30',
        lida: true,
    },
    {
        id: 2,
        alunoId: '1',
        autor: 'Ana Silva',
        perfil: 'Família',
        texto: 'Que notícia maravilhosa, Professor! Ficamos muito felizes em saber que ele está se adaptando bem.',
        hora: '14:35',
        lida: true,
    },
    {
        id: 3,
        alunoId: '1',
        autor: 'Prof. Gabriel Santos',
        perfil: 'Escola',
        texto: 'Com certeza! Seguiremos estimulando esse progresso por aqui. Qualquer dúvida estou à disposição.',
        hora: '14:42',
        lida: false,
    },
];

export const profissionaisIniciais = [
    {
        id: 1,
        nome: 'Dra. Maria Silva',
        area: 'Fonoaudióloga',
        autorizado: true,
    },
    {
        id: 2,
        nome: 'Dr. João Pereira',
        area: 'Psicólogo',
        autorizado: true,
    },
];

export const reuniaoInicial = {
    data: '2026-12-10',
    hora: '14:00',
    local: 'Sala de Reuniões',
};

export const ataInicial =
    'Reunião de alinhamento: acompanhamento da rotina, estratégias de comunicação e próximos objetivos pedagógicos.';