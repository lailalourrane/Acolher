export type Turno = 'Manhã' | 'Tarde';
export type NivelSuporte = 1 | 2 | 3;
export type Engajamento = 'Alto' | 'Médio' | 'Baixo';
export type StatusPei = 'Concluído' | 'Em andamento' | 'Em revisão';

export interface Aluno {
  id: string;
  nome: string;
  turma: string;
  turno: Turno;
  nivelSuporte: NivelSuporte;
  comunicacao: string;
  engajamento: Engajamento;
  indiceInclusao: number; // 0 a 100
  statusPei: StatusPei;
  necessidades: string[];
  estrategiasEficazes: string[];
  gatilhosSensoriais: string[];
  medicamentosECuidados: string;
  dataNascimento?: string;
  responsavel?: string;
  telefoneResponsavel?: string;
  endereco?: string;
  observacoesComportamentais?: string;
  sensibilidadesSensoriais?: string;
  informacoesPedagogicas?: string;
  documentos?: string[];
}

export interface MetaPEI {
  id: string;
  alunoId: string;
  disciplina: string;
  objetivo: string;
  progresso: number; // 0 a 100
  status: 'Alcançada' | 'Em andamento' | 'Em revisão';
  bimestre: '1º Bim' | '2º Bim' | '3º Bim' | '4º Bim';
  ultimaAtualizacao: string;
}

export interface RegistroRapido {
  id: string;
  alunoId: string;
  tipo:
    | 'Ocorrência'
    | 'Gatilho Sensorial'
    | 'Evento de Convivência'
    | 'Comportamento Positivo';
  observado: string[];
  observacao?: string;
  local: string;
  dataHora: string;
  autor: string;
}

export interface RegistroCrise {
  id: string;
  alunoId: string;
  local: string;
  data: string;
  horaInicio: string;
  intensidade: 'Leve' | 'Moderada' | 'Intensa';
  duracaoMinutos: number;
  descricao: string;
}

export interface TransicaoEscolar {
  id: string;
  alunoId: string;
  tipo:
    | 'Mudança de Professor'
    | 'Mudança de Turma'
    | 'Mudança de Turno'
    | 'Mudança de Série'
    | 'Mudança de Escola';
  professorAnterior: string;
  novoProfessor: string;
  dataPrevista: string;
  status: 'Programada' | 'Em andamento' | 'Concluída';
  confirmacaoLeitura: boolean;
}